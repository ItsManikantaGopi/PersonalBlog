# Manikanta Gopi — Backend & Platform Engineering

Professional portfolio and engineering writing site for Manikanta Gopi.

Two pages, one monochrome theme — white type and white-stroke diagrams on a black page, serif for prose and mono for structure.

- `/` — research notes: expertise, the research notes themselves (question, method, finding, figure), and contact. Nothing else.
- `/engineering` — the software engineering profile: results, problems, work, services, experience and toolkit.

## Development

Requirements: Node.js and npm.

```sh
npm i
npm run dev
```

## Production build

```sh
npm run build
```

## Content

All content is centralized in `src/data/portfolio.ts`.

- Profile and contact details
- `expertise` and `research` — the homepage
- Consulting services, problems, results, projects, experience and skills — `/engineering`

Diagrams live in `src/components/diagram.tsx`: hand-drawn SVG in a single ink
colour, inherited through `currentColor`, so figures stay white-on-black.

Professional static assets live under `public/`.
