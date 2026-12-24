# Manikanta Gopi — Backend & Platform Engineering

Professional portfolio and engineering writing site for Manikanta Gopi.

The site comes in seven versions, with a small menu in the top left corner of each to switch between them:

- `/` — **V3, anime**: a walk past problems solved, drawn as a battle anime. This is what people see first.
- `/v1` — **V1, the road**: a ball rolling past one building per area of work.
- `/v2` — **V2, the forest**: the same walk through a painted night forest.
- `/v4` — **V4, white ink**: the same walk in thin white lines on a plain black page.
- `/v5` — **V5, the ride in 3D**: he walks, a foal branded AI joins him and grows, and he gallops off on it. The pace follows AI from 2017 to now.
- `/v6` — **V6, the ride, drawn**: the same ride in V3's anime style.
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

V1 to V6 are plain HTML and canvas, served as they are by `src/lib/variant-page.ts`, which adds the page metadata and the version menu.

- `src/variants/` — the pages: `road.html` (V1, one self-contained file), `forest.html` (V2), `anime.html` (V3) and `ink.html` (V4).
- `public/forest/` — shared by V2, V3 and V4:
  - `data.js` — the problems, houses and rooms. Edit this to change what they say.
  - `logos.js` — technology logos from open icon sets and the projects themselves. Each mark belongs to its owner.
  - `matter.min.js` — [Matter.js](https://brm.io/matter-js/) 0.20.0 (MIT), used for the falling blocks.
- `public/forest/night/` (V2), `anime/` (V3) and `line/` (V4) — each version's drawing code, in the same four parts: `paint.js` (colours, trees, sky, animals), `walker.js` (the person and the ball), `forest.js` (the trail and the scroll) and `inside.js` (the rooms and falling blocks).
- `public/ride/` — V5 and V6. `story.js` holds the timeline, the pace, the items and the controls for both; `ride3d.js` and `ride2d.js` draw it. The models are by [Quaternius](https://quaternius.com) (CC0), three.js is MIT, and the frames in `art/` were rendered from the same models.
- `src/lib/versions.ts` — the names and addresses behind the version menu. To change the homepage, serve another page from `src/routes/index.tsx` and swap the addresses here.

Diagrams live in `src/components/diagram.tsx`: hand-drawn SVG in a single ink
colour, inherited through `currentColor`, so figures stay white-on-black.

Professional static assets live under `public/`.
