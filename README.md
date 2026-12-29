<p>
  <picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/header/grid.svg?title=aditsuru.com&amp;subtitle=A+digital+space+for+my+projects%2C+experiments%2C+and+creative+work.&amp;logo=data%3Aimage%2Fsvg%2Bxml%2C%3Csvg+xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27+viewBox%3D%270+0+24+24%27%3E%3Cpath+fill%3D%27%2523000%27+d%3D%27M0+18.67V8H2.67V5.33H8V8H10.67V18.67H8V8H2.67V18.67H0Z+M2.67+13.33V10.67H8V13.33H2.67Z+M13.33+8V5.33H24V8H13.33Z+M17.33+18.67V8H20V18.67H17.33Z%27%2F%3E%3C%2Fsvg%3E&amp;size=wide&amp;mode=dark&amp;theme=zinc&amp;font=geist" /><img alt="aditsuru.com" src="https://shieldcn.dev/header/grid.svg?title=aditsuru.com&amp;subtitle=A+digital+space+for+my+projects%2C+experiments%2C+and+creative+work.&amp;logo=data%3Aimage%2Fsvg%2Bxml%2C%3Csvg+xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27+viewBox%3D%270+0+24+24%27%3E%3Cpath+fill%3D%27%2523000%27+d%3D%27M0+18.67V8H2.67V5.33H8V8H10.67V18.67H8V8H2.67V18.67H0Z+M2.67+13.33V10.67H8V13.33H2.67Z+M13.33+8V5.33H24V8H13.33Z+M17.33+18.67V8H20V18.67H17.33Z%27%2F%3E%3C%2Fsvg%3E&amp;size=wide&amp;mode=light&amp;theme=zinc&amp;font=geist" /></picture>
</p>

<p>
  <a href="./LICENSE"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/github/aditsuru/aditsuru.com/license.svg?variant=outline&amp;font=geist" /><img alt="license" src="https://shieldcn.dev/github/aditsuru/aditsuru.com/license.svg?variant=outline&amp;mode=light&amp;font=geist" /></picture></a>
  <picture><source media="(prefers-color-scheme: dark)" srcset="https://www.shieldcn.dev/github/stars/aditsuru/aditsuru.com.svg?variant=outline&amp;mode=dark&amp;font=geist" /><img alt="GitHub stars" src="https://www.shieldcn.dev/github/stars/aditsuru/aditsuru.com.svg?variant=outline&amp;mode=light&amp;font=geist" /></picture>
  <a href="https://github.com/aditsuru/aditsuru.com"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/views/repo/aditsuru/aditsuru.com.svg?variant=outline&amp;font=geist" /><img alt="repo views" src="https://shieldcn.dev/views/repo/aditsuru/aditsuru.com.svg?variant=outline&amp;mode=light&amp;font=geist" /></picture></a>
</p>

I’m Adi, a design engineer. This is the source for my portfolio. You can explore how I built the site, from the interface and animations to the content pipeline.

[Visit my portfolio](https://aditsuru.com) · [Read the blog](https://aditsuru.com/blog) · [See my projects](https://aditsuru.com/projects)

[![aditsuru.com](https://cdn.aditsuru.com/brand/og-image.png)](https://aditsuru.com)

## Explore the site

I built the site with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, and shadcn/ui on Base UI.

- **Portfolio** — Profile, projects, and experience live in TypeScript files under [src/data](./src/data). Start with [user.ts](./src/data/user.ts) to update the profile.
- **Blog** — Posts are MDX files in a separate private repository. A GitHub webhook revalidates the site when I push.
- **Markdown** — Every post has a plain-text version at `/raw/blog/<slug>.md`.
- **Details** — A command menu, festival themes, a synced lyrics player, and analytics with PostHog.

## License and branding

You can reuse my code under the [MIT license](./LICENSE). Keep the copyright and permission notices in copies or substantial portions of the work.

If you fork this site, replace my personal details, name, logo, and images before publishing. The [trademark and brand policy](./TRADEMARK.md) explains what the license doesn’t cover and when you need permission.

## Credits

The site is adapted from [chanhdai.com](https://chanhdai.com) by Chánh Đại. The charts are adapted from [Bklit UI](https://github.com/bklit/bklit-ui).
