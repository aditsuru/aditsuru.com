import { ChevronDownIcon } from "lucide-react";
import {
	Panel,
	PanelContent,
	PanelHeader,
	PanelTitle,
} from "@/components/layout/panel";
import { PanelTitleCopy } from "@/components/layout/panel-title-copy";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/components/primitive/collapsible";
import { Button } from "@/components/ui/button";
import { EXPERIENCES } from "@/data/experiences";
import { ExperienceItem } from "./experience-item";
import type { Experience } from "./experience-types";

const MAX = 3;

const ID = "experience";

export function Experiences() {
	return (
		<Panel className="screen-line-bottom-none" id={ID}>
			<PanelHeader>
				<PanelTitle>
					Background
					<PanelTitleCopy id={ID} />
				</PanelTitle>
			</PanelHeader>

			<PanelContent className="py-0">
				<ExperienceList experiences={EXPERIENCES.slice(0, MAX)} />
			</PanelContent>

			{EXPERIENCES.length > MAX && (
				<Collapsible className="group/collapsible screen-line-bottom">
					<CollapsibleContent render={<div className="px-4" />}>
						<ExperienceList experiences={EXPERIENCES.slice(MAX)} />
					</CollapsibleContent>

					<div className="-mt-px flex items-center justify-center py-4">
						<CollapsibleTrigger
							render={
								<Button className="gap-2 pr-2.5 pl-3" variant="eink" size="sm">
									<span className="hidden group-data-closed/collapsible:block">
										Show more
									</span>

									<span className="hidden group-data-open/collapsible:block">
										Show less
									</span>

									<ChevronDownIcon className="group-data-open/collapsible:rotate-180" />
								</Button>
							}
						/>
					</div>
				</Collapsible>
			)}
		</Panel>
	);
}

function ExperienceList({ experiences }: { experiences: Experience[] }) {
	return (
		<>
			{experiences.map((experience) => (
				<ExperienceItem key={experience.id} experience={experience} />
			))}
		</>
	);
}
