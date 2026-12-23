# Manikanta Gopi — Backend & Platform Engineering

Professional portfolio and engineering writing site for Manikanta Gopi.

The site comes in three versions, with a small menu in the top left corner of each to switch between them:

- `/` — **V2, the forest**: one day in a battle anime, walking past problems solved, grouped by technology. This is what people see first.
- `/v1` — **V1, the road**: a ball rolling past one building per area of work.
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

V1 and V2 are plain HTML and canvas, served as they are by `src/lib/variant-page.ts`, which adds the page metadata and the version menu.

- `src/variants/road.html` — V1, one self-contained file.
- `src/variants/forest.html` — V2's markup and styles. Its scripts are in `public/forest/`:
  - `data.js` — the problems, houses and rooms. Edit this to change what V2 says.
  - `paint.js` — the day's colours, trees, rock, clouds and beasts.
  - `walker.js` — the fighter, his aura and the ball.
  - `forest.js` — the trail, the towers and the scroll.
  - `inside.js` — the rooms and the falling blocks.
  - `logos.js` — technology logos from open icon sets and the projects themselves. Each mark belongs to its owner.
  - `matter.min.js` — [Matter.js](https://brm.io/matter-js/) 0.20.0 (MIT), used for the falling blocks.
- `src/lib/versions.ts` — the names and addresses behind the version menu.

Diagrams live in `src/components/diagram.tsx`: hand-drawn SVG in a single ink
colour, inherited through `currentColor`, so figures stay white-on-black.

Professional static assets live under `public/`.
