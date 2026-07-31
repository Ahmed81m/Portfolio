# Ahmed Reda — AI Automation Engineer Portfolio

Pure HTML/CSS/JS, Dark Blue theme. No frameworks, no build step, no dependencies beyond Google Fonts (Inter + JetBrains Mono). Ready to push straight to GitHub Pages.

## Structure
```
.
├── index.html                  Home — Hero, About, Expertise, Tech Stack, Projects, Testing, Contact
├── projects/
│   └── project.html            Single template for all 14 project case studies (reads ?id= from the URL)
├── css/
│   ├── tokens.css              Dark Blue design tokens (color, type, spacing, shadow, motion)
│   ├── base.css                 Reset, typography, background treatment, scroll-reveal utilities
│   ├── components.css           Buttons, nav, cards, tags, footer
│   ├── sections.css             Section layout (hero, about, expertise, stack, projects, testing, contact)
│   ├── project.css              Project detail page layout
│   └── animations.css           Keyframes + mobile menu
├── js/
│   ├── projects-data.js         All 14 projects — single source of truth for cards + detail pages
│   ├── testing-data.js          The 5 Testing section entries
│   ├── tech-stack-data.js       Tech Stack data + custom icon set + renderer
│   ├── render-cards.js          Renders the 14 project cards on index.html
│   ├── render-testing.js        Renders the Testing section cards
│   ├── project-render.js        Renders one project onto projects/project.html and hides empty sections
│   └── main.js                  Nav blur, scroll reveal, ripple, mobile menu, progress bar, smooth scroll
├── assets/projects/             Real screenshots + 4 custom-designed covers (SVG)
└── README.md
```

## Portable image paths (important if you rename the repo)
Every path in `projects-data.js` / `testing-data.js` is stored **root-relative with no leading slash**
(e.g. `assets/projects/x.png`), never `/RepoName/assets/...` and never `../assets/...`. `index.html` uses
these as-is; `js/project-render.js` prepends `../` itself when injecting them into `projects/project.html`
(which lives one folder deeper). This means the site works unmodified under **any** repo name or path —
`username.github.io/anything/` — with zero edits.

## Covers
9 of the 14 projects use real screenshots from your n8n workflows. The other 5 (Payment Validation,
Workspace Suite, Agent Architecture, Workflow Documentation, and Image-to-Video which reuses the Social
Media Automation workflow screenshot since it's the same underlying workflow) did not have a dedicated
screenshot, so those 4 have hand-designed SVG covers (`assets/projects/*-cover.svg`) — dark-blue gradient,
project title, and the relevant tool tags — built specifically for this brief rather than left blank or
reusing an unrelated screenshot.

## No TODO / placeholder text anywhere
Every project page shows **only** the sections you actually gave content for:
- **Business Problem, Objectives, Challenges, Lessons Learned** — filled in for the 12 projects you sent
  real content for. **Image-to-Video AI Automation** and **Workflow Documentation & Visual Architecture**
  have none of this yet, so `js/project-render.js` hides those sections entirely on those two pages — no
  placeholder text, no gap, and the step numbers (01, 02, 03…) renumber automatically so there's never a
  skipped number.
- Same rule in the Testing section: **REST API Testing** and **Performance Testing** show description-only
  cards with no Business Problem/Objectives/Challenges/Lessons block, exactly as you asked.
- **Cykaly** has real narrative content but no screenshot on file — it renders as a text-only card, no
  invented image.

To add the missing fields later: open `js/projects-data.js`, add `businessProblem` / `objectives` (array)
/ `challenges` (array) / `lessonsLearned` / `timeline` to the relevant project object, save — the section
reappears automatically on that project's page. No HTML editing required.

## Tech Stack icons
The icons next to each tool are a **custom hand-drawn set** (`js/tech-stack-data.js`), not official brand
logos — there was no access to real logo files, and you confirmed a custom icon set was fine. Every tool
you listed is included, grouped, with nothing added beyond your list.

## Verified before packaging
- Zero occurrences of TODO / Placeholder / Lorem ipsum / Coming Soon / TBD / N/A / Unknown anywhere in the
  rendered output (checked programmatically across index.html and all 14 project pages).
- All 14 projects appear on the home page; all 14 project links resolve; all images (screenshots + SVG
  covers) load with no broken `<img>`.
- No browser console errors on desktop or mobile viewports.
- Images use `loading="lazy"`; fonts load from Google Fonts; semantic landmarks (`header`, `nav`, `main`,
  `footer`, `section`) and basic meta/OG tags are in place for SEO.

## Editing content
- **Site-wide copy** (Hero, About, Expertise, Tech Stack labels, Contact): edit directly in `index.html`.
- **Projects**: edit `js/projects-data.js`.
- **Testing section**: edit `js/testing-data.js`.
