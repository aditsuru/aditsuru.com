import { Panel, PanelContent } from "@/components/layout/panel";
import { USER } from "@/data/user";

export function Quote() {
	return (
		<Panel>
			<h2 className="sr-only">Personal motto</h2>
			<PanelContent className="px-8 py-12 md:px-12 md:py-16">
				<div className="text-foreground relative ml-1.5 w-full font-serif text-xl md:text-2xl">
					<span
						className="text-muted-foreground absolute -left-3 select-none"
						aria-hidden="true"
					>
						“
					</span>
					<p className="inline text-pretty">{USER.quote}</p>
					<span
						className="text-muted-foreground absolute translate-x-0.5 select-none"
						aria-hidden="true"
					>
						”
					</span>
				</div>
			</PanelContent>
		</Panel>
	);
}
