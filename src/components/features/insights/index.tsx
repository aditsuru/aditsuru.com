import { Suspense } from "react";
import {
	InsightsChart,
	InsightsChartSkeleton,
} from "@/components/features/insights/insights-chart";
import {
	InsightsMetrics,
	InsightsMetricsSkeleton,
} from "@/components/features/insights/insights-metrics";
import { Panel, PanelHeader, PanelTitle } from "@/components/layout/panel";
import { PanelTitleCopy } from "@/components/layout/panel-title-copy";
import { getInsights } from "@/data/insights";

const ID = "insights";

export default function Insights() {
	return (
		<Panel id={ID}>
			<PanelHeader>
				<PanelTitle>
					Insights
					<PanelTitleCopy id={ID} />
				</PanelTitle>
			</PanelHeader>

			<dl>
				<InsightsField label="Source">
					<a
						href="https://posthog.com"
						className="link-underline"
						target="_blank"
						rel="noopener"
					>
						PostHog
					</a>
				</InsightsField>
			</dl>

			<div className="screen-line-top">
				<Suspense fallback={<InsightsContentSkeleton />}>
					<InsightsContent />
				</Suspense>
			</div>
		</Panel>
	);
}

function InsightsField({
	label,
	children,
}: {
	label: string;
	children: React.ReactNode;
}) {
	return (
		<div className="flex min-w-0 flex-col gap-1 p-4 pt-3">
			<dt className="text-muted-foreground text-[0.625rem]/4 font-medium tracking-wider uppercase">
				{label}
			</dt>
			<dd className="text-sm/none">{children}</dd>
		</div>
	);
}

async function InsightsContent() {
	const data = await getInsights();

	if (data === null) {
		return (
			<div className="grid aspect-2/1 w-full place-content-center sm:aspect-3/1">
				<p className="text-muted-foreground">No insights available.</p>
			</div>
		);
	}

	return (
		<>
			<InsightsMetrics summary={data.summary} />
			<InsightsChart series={data.series} />
		</>
	);
}

function InsightsContentSkeleton() {
	return (
		<>
			<InsightsMetricsSkeleton />
			<InsightsChartSkeleton />
		</>
	);
}
