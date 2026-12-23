# Manikanta Gopi — Backend & Platform Engineering

Professional portfolio and engineering writing site for Manikanta Gopi.

The site comes in five versions, with a small menu in the top left corner of each to switch between them:

- `/` — **V2, the forest**: a night walk past problems solved, grouped by technology. This is what people see first.
- `/v1` — **V1, the road**: a ball rolling past one building per area of work.
- `/v3` — **V3, anime**: the same walk as a battle anime.
- `/v4` — **V4, white ink**: V3 as a night episode, white ink on black with colour only in shadows, power and icons.
- `/classic` — **Current**: research notes, with expertise, the notes themselves (question, method, finding, figure), and contact.

The current site keeps one monochrome theme — white type and white-stroke diagrams on a black page, serif for prose and mono for structure. It also includes:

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

## The illustrated versions

V1 to V4 are plain HTML and canvas, served as they are by `src/lib/variant-page.ts`, which adds the page metadata and the version menu.

- `src/variants/` — the pages: `road.html` (V1, one self-contained file), `forest.html` (V2), `anime.html` (V3) and `ink.html` (V4).
- `public/forest/` — shared by V2, V3 and V4:
  - `data.js` — the problems, houses and rooms. Edit this to change what they say.
  - `logos.js` — technology logos from open icon sets and the projects themselves. Each mark belongs to its owner.
  - `matter.min.js` — [Matter.js](https://brm.io/matter-js/) 0.20.0 (MIT), used for the falling blocks.
- `public/forest/night/` — V2's drawing code, and `public/forest/anime/` — V3's. Both have the same parts: `paint.js` (colours, trees, sky, animals), `walker.js` (the person and the ball), `forest.js` (the trail and the scroll) and `inside.js` (the rooms and falling blocks).
- `public/forest/anime/ink.js` — turns V3 into V4.
- `src/lib/versions.ts` — the names and addresses behind the version menu. To change the homepage, serve another page from `src/routes/index.tsx` and swap the addresses here.

Diagrams live in `src/components/diagram.tsx`: hand-drawn SVG in a single ink
colour, inherited through `currentColor`, so figures stay white-on-black.

Professional static assets live under `public/`.
