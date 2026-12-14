import { Greeting } from "@/components/features/greeting";
import {
	Panel,
	PanelContent,
	PanelHeader,
	PanelTitle,
} from "@/components/layout/panel";
import { Markdown } from "@/components/markdown";
import {
	HandwrittenArrow,
	HandwrittenNote,
} from "@/components/primitive/handwritten-note";
import { USER } from "@/data/user";

const ID = "about";

function About() {
	return (
		<Panel id={ID}>
			<PanelHeader>
				<PanelTitle render={<Greeting />} />
			</PanelHeader>
			<PanelContent>
				<div className="typeset typeset-description [&_li]:ps-0.5 [&_ul]:ps-3.5">
					<Markdown>{USER.about}</Markdown>
				</div>
			</PanelContent>

			<HandwrittenNote className="top-2 left-full ml-4 hidden w-30 flex-col items-start lg:flex">
				<span className="-rotate-6">spider-verse intro</span>
				<HandwrittenArrow className="size-7 -translate-x-3 translate-y-2 scale-x-100 rotate-12" />
			</HandwrittenNote>
		</Panel>
	);
}

export { About };
