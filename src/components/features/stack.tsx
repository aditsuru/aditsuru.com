import {
	Panel,
	PanelContent,
	PanelHeader,
	PanelTitle,
} from "@/components/layout/panel";
import { PanelTitleCopy } from "@/components/layout/panel-title-copy";
import { STACK } from "@/data/stack";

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
					{STACK.map((list, index) => (
						<li
							className="col-span-2 grid grid-cols-subgrid border-line not-last:border-b"
							key={list.category}
						>
							<h3 className="flex gap-1 border-r border-line py-8 pr-4 pl-4 text-wrap type-2 max-md:flex-col md:items-center md:gap-2 md:pr-6">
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
											className="group/link inline-flex h-7 shrink-0 items-center justify-center gap-1.5 border border-foreground bg-background bg-clip-padding p-2 px-2.5 text-sm font-medium whitespace-nowrap text-foreground transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px dark:border-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5"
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
