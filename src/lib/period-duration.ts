import { differenceInMonths, parse } from "date-fns";
import { cacheLife } from "next/cache";

// Accepts "MM.YYYY" or "YYYY". Omit `end` for ongoing periods.
export async function formatPeriodDuration(
	start: string,
	end?: string
): Promise<string> {
	const startHasMonth = start.includes(".");
	const endHasMonth = end ? end.includes(".") : true;

	// Both year-only: no month arithmetic needed
	if (!startHasMonth && end && !endHasMonth) {
		const years = Number.parseInt(end, 10) - Number.parseInt(start, 10);
		return years > 0 ? `${years}y` : "";
	}

	const startDate = parsePeriodDate(start, "first");
	const endDate = end ? parsePeriodDate(end, "last") : await getToday();

	// +1 counts both the start and end months
	const totalMonths = differenceInMonths(endDate, startDate) + 1;
	if (totalMonths <= 0) return "";
	if (totalMonths < 12) return `${totalMonths}m`;

	const years = Math.floor(totalMonths / 12);
	const months = totalMonths % 12;
	return months === 0 ? `${years}y` : `${years}y ${months}m`;
}

async function getToday() {
	"use cache";
	cacheLife("days");
	return new Date();
}

function parsePeriodDate(value: string, fallbackMonth: "first" | "last"): Date {
	const normalized = value.includes(".")
		? value
		: `${fallbackMonth === "last" ? "12" : "01"}.${value}`;
	return parse(normalized, "MM.yyyy", new Date(0));
}
