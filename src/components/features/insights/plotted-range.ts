import { parseISO } from "date-fns";

import type { InsightsPoint } from "@/data/insights";

/**
 * First and last plotted days, not the API range: that range ends exclusively,
 * so its end date is one day past the last point on the chart.
 */
export function getPlottedRange(
	series: InsightsPoint[]
): { start: Date; end: Date } | null {
	if (series.length === 0) {
		return null;
	}

	return {
		start: parseISO(series[0].date),
		end: parseISO(series[series.length - 1].date),
	};
}
