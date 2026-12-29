import Grid from "@/components/primitive/charts/grid";
import LineChart, { Line } from "@/components/primitive/charts/line-chart";
import { ChartTooltip } from "@/components/primitive/charts/tooltip";
import type { InsightsPoint } from "@/data/insights";
import { cn } from "@/lib/utils";

export function InsightsChart({ series }: { series: InsightsPoint[] }) {
	return (
		<>
			{series.length > 0 ? (
				<>
					<LineChart
						className={cn(
							"sm:aspect-3/1!",
							"[--chart-1:var(--color-zinc-900)] dark:[--chart-1:var(--color-zinc-100)]"
						)}
						data={series}
						margin={{ top: 16, right: 32, bottom: 40, left: 32 }}
					>
						<Grid horizontal />
						<Line dataKey="views" stroke="var(--chart-1)" strokeWidth={2} />
						<ChartTooltip rowLabels={{ views: "Page views" }} />
					</LineChart>
					<div className="sr-only">
						<table>
							<caption>Daily page views</caption>
							<thead>
								<tr>
									<th scope="col">Date</th>
									<th scope="col">Views</th>
								</tr>
							</thead>
							<tbody>
								{series.map((point) => (
									<tr key={point.date}>
										<th scope="row">{point.date}</th>
										<td>{point.views}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</>
			) : (
				<div className="grid aspect-2/1 w-full place-content-center sm:aspect-3/1">
					<p className="text-muted-foreground">No insights available.</p>
				</div>
			)}
		</>
	);
}

export function InsightsChartSkeleton() {
	return (
		<div aria-hidden inert>
			<div className="aspect-2/1 w-full sm:aspect-3/1" />
		</div>
	);
}
