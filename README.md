# 👻 KATCODED.DE

> My personal developer website and a home for my projects, my software engineering journey, and the things I love to build.

## About

KATCODED.DE is Kat's personal developer website and an ongoing learning project developed during software engineering training at **WBS CODING SCHOOL**.

Version **0.2.0** brings together the five portfolio pages and two design worlds. **Choose your vibe** switches between CUTE_COZY and DARK_MAGICAL and remembers the selection in the browser.

## Pages and features

| Route | Content |
| --- | --- |
| `/` | Personal introduction, coding crew and six links into Kat's developer world. |
| `/projects` | Nine project profiles, category filters, development legend and detail dialogs. |
| `/about` | The many sides of Kat, a chapter selector and the Tiny Chaos Crew. |
| `/dev-tools` | Six interactive tool entries and four cards about Kat's developer workspace. |
| `/roadmap` | A filterable project roadmap with expandable cards, detail dialogs and a milestone archive. |

The five routes share the header, theme picker and footer. Cards, filters, links and native dialogs support keyboard navigation with a consistent focus indicator.

## Data and architecture

- `src/data/projects.ts` stores the portfolio profiles. The server passes public records to the gallery.
- `src/data/roadmap.ts` stores public roadmap milestones. Status and archival are independent.
- `src/lib/images.ts` pairs the illustrations for the two themes. `src/lib/icons.ts` contains the shared icon imports.
- KATUARY remains the planned location for private project management. The portfolio currently reads from local public data.

The site uses Next.js 16.5.0, React 19.3.0, TypeScript, Tailwind CSS and CSS Modules. Production hosting is connected to Vercel through the GitHub `main` branch. The repository also contains Cloudflare deployment configuration from earlier work.

## Run locally

Use Node.js 24 and npm 12, install the locked dependencies, then start the application.

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run the release checks with the following commands.

```bash
npm run lint
./node_modules/.bin/tsc --noEmit --incremental false
npm run build
git diff --check
```

See the [changelog](CHANGELOG.md) for the release contents.

## Illustrations and AI transparency

The illustrations and pixelart used on this website have so far been created with generative AI. Kat develops the motifs, characters, and creative direction as part of her own creative world and intends to add more hand-drawn pixelart over time.

A visible disclosure appears in the shared footer, with a fuller explanation on `/about`.

## Developer and project documentation

Built by **Kat**, the developer behind **KATCODED**, an aspiring software engineer who enjoys turning creative ideas into useful, personal software.

[GitHub profile](https://github.com/kattykit1991)

- [Current project state](dev-tools/PROJECT_STATE.md)
- [Requirements and scope decisions](dev-tools/PROJECT_REQUIREMENTS.md)
- [Build guide and historical learning stages](dev-tools/PROJECT_BUILD_GUIDE.md)
- [KAT · DEV TOOLS](dev-tools/DEV_TOOLS_README.md)

The public README is the project introduction. Internal progress and the next development step belong in `dev-tools/PROJECT_STATE.md`; local design references under `references/` are not part of the published repository.
