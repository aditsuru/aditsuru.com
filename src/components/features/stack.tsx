import {
	Panel,
	PanelContent,
	PanelHeader,
	PanelTitle,
} from "@/components/layout/panel";
import { PanelTitleCopy } from "@/components/layout/panel-title-copy";
import { stack } from "@/data/stack";

const ID = "stack";

function Stack() {
	return (
		<Panel id={ID}>
			<PanelHeader>
				<PanelTitle>
					Stack
					<PanelTitleCopy id={ID} />
				</PanelTitle>
			</PanelHeader>
			<PanelContent className="p-0">
				<ul className="grid grid-cols-[1fr_2fr] md:grid-cols-[auto_1fr]">
					{stack.map((list, index) => (
						<li
							className="border-line col-span-2 grid grid-cols-subgrid not-last:border-b"
							key={list.category}
						>
							<h3 className="border-line type-2 flex gap-1 border-r py-8 pr-4 pl-4 text-wrap max-md:flex-col md:items-center md:gap-2 md:pr-6">
								<span aria-hidden="true" className="text-muted-foreground">
									{String(index + 1).padStart(2, "0")}
								</span>
								{list.category}
							</h3>
							<ul className="flex flex-wrap items-center gap-1.5 px-4 py-4">
								{list.items.map((item) => (
									<li key={item.href}>
										<a
											href={item.href}
											className="border-foreground bg-background text-foreground dark:border-muted-foreground group/link focus-visible:border-ring focus-visible:ring-ring/50 inline-flex h-7 shrink-0 items-center justify-center gap-1.5 border bg-clip-padding p-2 px-2.5 text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:ring-3 active:not-aria-[haspopup]:translate-y-px [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5"
											target="_blank"
											rel="noopener"
										>
											<item.Icon />
											{item.label}
										</a>
									</li>
								))}
							</ul>
						</li>
					))}
				</ul>
			</PanelContent>
		</Panel>
	);
}

export { Stack };
