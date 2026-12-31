import { format, parseISO } from "date-fns";
import { EyeIcon } from "lucide-react";
import { Suspense } from "react";
import { getPostViews } from "@/features/doc/data/views";
import { getReadingMinutes } from "@/features/doc/lib/reading-time";
import { formatNumber } from "@/lib/format";

type DocMetaProps = {
	path: string;
	content: string;
	createdAt: string;
	updatedAt?: string;
};

export function DocMeta({ path, content, createdAt, updatedAt }: DocMetaProps) {
	const date = updatedAt ?? createdAt;
	const label = updatedAt ? "Updated" : "Published";

	return (
		<dl className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground screen-line-bottom">
			<div className="flex items-center gap-1">
				<dt className="sr-only">Reading time</dt>
				<dd className="tabular-nums">{getReadingMinutes(content)} min read</dd>
			</div>

			<Suspense fallback={null}>
				<DocViews path={path} />
			</Suspense>

			<span aria-hidden>·</span>

			<div>
				<dt className="sr-only">{label}</dt>
				<dd>
					{label}{" "}
					<time dateTime={date}>{format(parseISO(date), "d MMM yyyy")}</time>
				</dd>
			</div>
		</dl>
	);
}

async function DocViews({ path }: { path: string }) {
	const views = await getPostViews(path);

	if (views === null || views === 0) return null;

	return (
		<div className="flex items-center gap-2">
			<span aria-hidden>·</span>
			<dt className="sr-only">Views</dt>
			<dd className="flex items-center gap-1.5 tabular-nums">
				<EyeIcon className="size-4" />
				{formatNumber(views)} {views === 1 ? "view" : "views"}
			</dd>
		</div>
	);
}
