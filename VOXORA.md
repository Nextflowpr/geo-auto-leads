# Voxora

## Design system
Midnight surfaces, electric violet, coral pink and cyan highlights. Space Grotesk headings, Inter body and JetBrains Mono commands. 8px spacing rhythm, small repeated cards and translucent creator panels. A complementary light palette is included. Motion respects reduced-motion preferences.

## Project structure
```
src/
  assets/
    voxora-hero.asset.json
    voxora-robot.asset.json
  components/
    ui/                       # Shared accessible controls
    voxora/
      shell.tsx               # Announcement, navigation, theme, account preview, footer
      creator.tsx             # Upload/prompt and sample preview
      model-scene.tsx         # Lazy-loaded Three.js robot
      sections.tsx            # Landing-page sections
  lib/
    voxora.ts                 # Brand, menu data, metadata
  routes/
    __root.tsx                # Document shell and fonts
    index.tsx                 # Landing page
    pricing.tsx               # Pricing, comparison and FAQ
    explore.$slug.tsx         # Supporting named pages
  styles.css                  # Tailwind v4 tokens and layouts
```

## Run locally
```
bun install
bun run dev
```
Or use `npm install` and `npm run dev`. The project uses the existing TanStack Start framework, not Next.js; Tailwind v4 uses CSS tokens rather than tailwind.config.ts. The Lovable preview starts automatically.

## Customize
- Brand and navigation: `src/lib/voxora.ts`.
- Colors, spacing, typography and animations: `src/styles.css`.
- Fonts: root route head links.
- Opening headline and SEO: `src/routes/index.tsx`.
- Feature text, testimonials, compatibility lists: `src/components/voxora/sections.tsx`.
- Plans: `src/routes/pricing.tsx`.
- Artwork: the JSON asset pointers under `src/assets/`.

## Theme boundaries
Uploads are browser-local; text and image flows show an interactive sample robot, not AI output. The sample OBJ is a cube mesh. Accounts, social login, subscriptions, newsletter, contact delivery, MCP commands and desktop downloads are not connected. Illustrative ratings, metrics, testimonials, plans and comparison imagery are identified as samples. No security certification or partnership is claimed. The before/after image is a visual treatment of the same artwork, not evidence of generation or repair. Motion preset selection is a UI preview, not an animation engine. No Lighthouse score is claimed.
