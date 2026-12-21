# Deepak Singh · Portfolio

A React single-page portfolio for research, selected projects, and firsthand interview experiences. Built with Vite and hosted at https://deepak91168.github.io/portfolio/ using GitHub Pages.

## Local development

Requires Node.js 22.12+.

```sh
npm ci
npm run dev
```

Open the `/portfolio/` URL printed by Vite. To check the production site:

```sh
npm test
npm run build
npm run preview
```

## Content

- `src/main.jsx`: homepage sections, navigation, and article layout.
- `src/content.js`: research and project summaries, plus article loading.
- `src/styles.css`: responsive design and reduced-motion styles.
- `content/posts/*.md`: original interview experiences, rendered without rewriting their text.
- `content/projects/*.md`: detailed project write-ups.
- `static/`: public assets, including original interview diagrams.

The current research and biography reflect the January–December 2026 MS(R) progress report. VPN research and the completed VCA monitoring collaboration have separate detail pages. The source report stays local and is excluded from version control.

The header theme toggle supports light and dark modes, defaults to dark mode, and remembers an explicit choice locally. Compact contact shortcuts reveal addresses on hover or keyboard focus; email clicks copy the address. There is no floating rail. Contact links remain inline, and the footer retains a back-to-top button.

Education is a compact timeline. Advisors and the teaching detail sit under IIT Delhi. The MS(R) current CGPA (8.53/10) comes from the progress report; the B.Tech CGPA (8.89/10) was supplied directly by the portfolio owner.

Leadership lists only the highest roles (ISTE Technical Head and Hult Prize Campus Director) and their résumé-backed contributions, without a timeline or role progression. Both original PDFs stay local.

Projects are grouped into Thesis & MS(R) work (IIT Delhi) and Other projects. Institution and project-type tags remain on each card. A separate clickable filter row offers All, Research, MS(R) Thesis, Open source, and Academic; empty project groups are hidden. Both IIT Delhi project cards are tagged Research and MS(R) Thesis, as requested by the portfolio owner; the VCA write-up retains the collaborative scope of the work. The current research widget uses a neutral border without a border glow; its small status light and illustration retain subtle dark-mode accents. Project cards use standard borders. Previews show the problem; detail pages cover contributions and results. Legacy #research and #work links still scroll to Projects. Interview prose remains unchanged, with a dedicated reading panel, desktop contents sidebar, mobile contents, and larger text.

The homepage introduction rotates through four headline/explanation pairs every eight seconds, without visible controls. It pauses on hover, keyboard focus, or a hidden tab; Space toggles rotation when focused. Reduced-motion users start with a static introduction. Slides reserve their maximum height to avoid layout jumps.

The homepage email is `deepak@cse.iitd.ac.in`.

## Deployment

Push to `main` to build and deploy with the existing GitHub Actions Pages configuration. Pull requests run checks and a build without publishing. Repository Settings → Pages → Source must be **GitHub Actions**.

Vite uses `/portfolio/` as its base. Hash navigation supports direct article links and browser refreshes on GitHub Pages. The build creates redirects for existing Hugo article URLs, `/about/`, `/contact/`, `/posts/`, and `/projects/` so existing links still reach the right content.

The previous Hugo configuration and theme are retained as reference but are no longer needed for the build. Bricolage Grotesque provides the name and headings; Nunito Sans provides body and navigation text. Both fonts are bundled locally through Fontsource with system fallbacks; no API keys or backend are required.

Institute crests are bundled locally for the education links. Sources: [IIT Delhi](https://home.iitd.ac.in/images/logo-iit.png) and [NIT Hamirpur](https://nith.ac.in/uploads/settings/15808764148265.png).

