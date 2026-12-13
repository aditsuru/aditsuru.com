import { Greeting } from "@/components/features/greeting";
import { Panel, PanelContent, PanelTitle } from "@/components/layout/panel";
import { Markdown } from "@/components/markdown";
import { USER } from "@/data/user";

function About() {
	return (
		<Panel>
			<PanelTitle render={<Greeting />} />
			<PanelContent>
				<div className="typeset typeset-description [&_li]:ps-0.5 [&_ul]:ps-3.5">
					<Markdown>{USER.about}</Markdown>
				</div>
			</PanelContent>
		</Panel>
	);
}

export { About };
