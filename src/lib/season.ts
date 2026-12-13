import { cacheLife } from "next/cache";
import { SITE_TIME_ZONE } from "@/config/site";
import {
	type FestivalId,
	type MonthDay,
	SEASONS,
	type Season,
	type SeasonId,
	type SeasonWindow,
} from "@/data/seasons";

const MS_PER_DAY = 86_400_000;
const NO_PEAK_DISTANCE = Number.MAX_SAFE_INTEGER;

/** "default" means no season or festival is active. */
export type ActiveSeasonId = SeasonId | "default";

export type GetActiveSeasonOptions = {
	/** Moment to evaluate. Defaults to now. */
	now: Date;
	/** IANA time zone used to decide what "today" is. */
	timeZone?: string;
	/** Force a season, for previewing in development. */
	override?: ActiveSeasonId;
};

const DEFAULT_SEASON: ActiveSeason = {
	id: "default",
	label: "Default",
	kind: "default",
};

type CalendarDate = { year: number; month: number; day: number };

// Calendar date as seen in `timeZone`, so the theme flips at local midnight
// instead of server (usually UTC) midnight.
function getCalendarDate(now: Date, timeZone: string): CalendarDate {
	const parts = new Intl.DateTimeFormat("en-US", {
		timeZone,
		year: "numeric",
		month: "numeric",
		day: "numeric",
	}).formatToParts(now);

	const read = (type: Intl.DateTimeFormatPartTypes) =>
		Number(parts.find((part) => part.type === type)?.value);

	return { year: read("year"), month: read("month"), day: read("day") };
}

// Dates are compared as UTC midnights so DST and local offsets never interfere.
function toUtcDay({ year, month, day }: CalendarDate) {
	return Date.UTC(year, month - 1, day);
}

function matchAroundPeak(
	todayUtc: number,
	peakUtc: number,
	daysBefore: number,
	daysAfter: number
) {
	const isActive =
		todayUtc >= peakUtc - daysBefore * MS_PER_DAY &&
		todayUtc <= peakUtc + daysAfter * MS_PER_DAY;

	return isActive
		? { distanceToPeak: Math.abs(todayUtc - peakUtc) / MS_PER_DAY }
		: null;
}

function matchWindow(window: SeasonWindow, today: CalendarDate) {
	const todayUtc = toUtcDay(today);

	switch (window.type) {
		case "recurring-range": {
			// month * 100 + day gives an orderable value, e.g. Dec 1 -> 1201
			const toOrdinal = ({ month, day }: MonthDay) => month * 100 + day;
			const current = toOrdinal(today);
			const from = toOrdinal(window.from);
			const to = toOrdinal(window.to);
			const isActive =
				from <= to
					? current >= from && current <= to
					: current >= from || current <= to; // wraps over New Year

			return isActive ? { distanceToPeak: NO_PEAK_DISTANCE } : null;
		}

		case "fixed-date": {
			const peakUtc = Date.UTC(
				today.year,
				window.peak.month - 1,
				window.peak.day
			);
			return matchAroundPeak(
				todayUtc,
				peakUtc,
				window.daysBefore,
				window.daysAfter
			);
		}

		case "yearly-dates": {
			const peakIso = window.peaks[today.year];

			if (!peakIso) {
				if (process.env.NODE_ENV !== "production") {
					console.warn(
						`[getActiveSeason] No festival date configured for ${today.year}.`
					);
				}
				return null;
			}

			const [year, month, day] = peakIso.split("-").map(Number);
			return matchAroundPeak(
				todayUtc,
				Date.UTC(year, month - 1, day),
				window.daysBefore,
				window.daysAfter
			);
		}
	}
}

export type ActiveSeason =
	| { id: "default"; label: "Default"; kind: "default" }
	| { id: FestivalId; label: string; kind: "festival" }
	| { id: Exclude<SeasonId, FestivalId>; label: string; kind: "season" };

function toActiveSeason(season: Season): ActiveSeason {
	if (season.kind === "festival") {
		return { id: season.id, label: season.label, kind: season.kind };
	}

	return { id: season.id, label: season.label, kind: season.kind };
}

/**
 * Returns the single season or festival that is active right now.
 * Conflicts: higher `priority` wins, then the closest peak date.
 */
export function getActiveSeason({
	now,
	timeZone = SITE_TIME_ZONE,
	override,
}: GetActiveSeasonOptions): ActiveSeason {
	if (override) {
		const forced = SEASONS.find((season) => season.id === override);
		return forced ? toActiveSeason(forced) : DEFAULT_SEASON;
	}

	const today = getCalendarDate(now, timeZone);

	const candidates = SEASONS.flatMap((season) => {
		const match = matchWindow(season.window, today);
		return match ? [{ season, distanceToPeak: match.distanceToPeak }] : [];
	}).sort(
		(a, b) =>
			b.season.priority - a.season.priority ||
			a.distanceToPeak - b.distanceToPeak
	);

	const winner = candidates[0]?.season;
	return winner ? toActiveSeason(winner) : DEFAULT_SEASON;
}

function getSecondsUntilNextMidnight(now: Date, timeZone: string) {
	const parts = new Intl.DateTimeFormat("en-US", {
		timeZone,
		hour: "numeric",
		minute: "numeric",
		second: "numeric",
		hourCycle: "h23",
	}).formatToParts(now);

	const read = (type: Intl.DateTimeFormatPartTypes) =>
		Number(parts.find((part) => part.type === type)?.value);

	const secondsElapsed =
		read("hour") * 3600 + read("minute") * 60 + read("second");
	return 86_400 - secondsElapsed;
}

export async function getCurrentSeason(
	options: Omit<GetActiveSeasonOptions, "now"> = {}
): Promise<ActiveSeason> {
	"use cache";

	const now = new Date();
	const secondsLeft = getSecondsUntilNextMidnight(
		now,
		options.timeZone ?? SITE_TIME_ZONE
	);

	cacheLife({
		stale: Math.min(300, secondsLeft),
		revalidate: secondsLeft,
		expire: secondsLeft + 1,
	});

	return getActiveSeason({
		...options,
		now,
	});
}
