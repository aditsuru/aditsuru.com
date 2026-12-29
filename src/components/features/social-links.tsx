"use client";

import { MailIcon } from "lucide-react";
import { Panel, PanelContent } from "@/components/layout/panel";
import { CopyButton } from "@/components/primitive/copy-button";
import {
	HandwrittenArrow,
	HandwrittenNote,
} from "@/components/primitive/handwritten-note";
import { TrackedAnchor } from "@/components/tracked-anchor";
import { Button } from "@/components/ui/button";
import { SOCIAL_LINKS } from "@/data/social-links";
import { USER } from "@/data/user";
import { track } from "@/lib/events";

const ID = "socials";

export function SocialLinks() {
	return (
		<Panel className="py-2 screen-line-top-none" id={ID}>
			<h2 className="sr-only">Social links</h2>

			<PanelContent>
				<ul className="flex flex-wrap gap-2">
					<li>
						<CopyButton
							size="default"
							variant="eink"
							text={USER.email}
							onCopySuccess={() => track("email_copy", { location: "hero" })}
							aria-label={`Copy email address ${USER.email}`}
						>
							<MailIcon className="size-4.5" />
							{USER.email}
						</CopyButton>
					</li>
					{SOCIAL_LINKS.map((item) => (
						<li key={item.title}>
							<Button
								className="[&_svg:not([class*='size-'])]:size-4.5"
								variant="eink"
								nativeButton={false}
								render={
									<TrackedAnchor
										href={item.href}
										target="_blank"
										rel="noopener"
										event="social_clicked"
										properties={{ platform: item.platform, location: "hero" }}
									>
										<item.Icon />
										{item.hideTitle ? (
											<span className="sr-only">{item.title}</span>
										) : (
											item.title
										)}
									</TrackedAnchor>
								}
							/>
						</li>
					))}
				</ul>
			</PanelContent>

			<HandwrittenNote className="-top-7 right-full mr-4 hidden w-20 flex-col items-end lg:flex">
				<span className="-rotate-6">connect</span>
				<HandwrittenArrow className="size-7 translate-x-3 -scale-x-100 -rotate-6" />
			</HandwrittenNote>
		</Panel>
	);
}
