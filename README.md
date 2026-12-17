# Voita website

Next.js (App Router) + Tailwind CSS v4 version of the "Voita road intelligence" design.

## Run
    npm install
    npm run dev        # http://localhost:3000

## Where things are
- `app/globals.css`       theme colours (light and dark) and fonts
- `app/page.tsx`          section order
- `components/map/`       map, route panel, pin card, pin icons
- `components/sections/`  the sections below the map
- `lib/`                  sample roads, pins, places, groups and routing

## Merging into an existing project
1. Copy `components/` and `lib/`.
2. Merge `app/globals.css`, `app/layout.tsx` and `app/page.tsx` with yours.
3. `npm i @fontsource-variable/plus-jakarta-sans`
4. Imports use the `@/` alias pointing at the project root. With a `src/` folder, put
   `components/` and `lib/` inside `src/`.
5. The theme needs Tailwind v4. On v3, the tokens must move into `tailwind.config`
   and some class names need changing.

## Still placeholder, as in the design
- Roads, reports, garages, Scouts and group counts are sample data (`lib/`).
- The map is a schematic SVG, not a real map provider.
- "Get the app" and the "Work with Voita" links point to `#app`.
- Reports are lost on reload; joined groups are saved in the browser.
- "Updated Xs ago" is a timer, not a real data refresh.
