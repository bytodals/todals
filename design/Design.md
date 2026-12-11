# Todals visual system

Dark editorial archive. The portfolio reference uses square corners, blackletter section headings, uppercase serif project titles, purple labels, inset overviews and monospace metadata.

## Style structure

- `src/app/globals.css`: fonts, palette, global reset, buttons, focus, motion and shared layout tokens.
- `src/styles/public.css`: navigation, hero, archive cards, social hub, footer and responsive public layouts.
- `src/styles/workspace.css`: private dashboard and authentication components.

Adjust shared tokens first. Public body text defaults to 16px, metadata to 14px. The hero uses a two-column grid with an independently sized artwork frame, then stacks on smaller screens. There are no autoplay animations. The original logo uses a bright CSS treatment on dark surfaces.

`reaper-source.svg` is the original source illustration; the rendered website uses `public/reaper.png`. Keep the separate `src/app/icon.svg` for Next.js favicon discovery.

The original hero/logo reference was not supplied; the current hero and logo treatment are proposals based on the actual available assets, not an exact reproduction of an unseen reference.
