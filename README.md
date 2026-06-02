# HABiTEK Marketing Kit

A small, self-contained recreation of what a HABiTEK ÉTS marketing site would look like, built from the brand's logo + badge artifacts only (no codebase or Figma was attached).

## Scope
- **Header** — fixed, white, mark + condensed nav + primary CTA.
- **Hero** — full-bleed photo placeholder, charcoal scrim, condensed display headline, two CTAs.
- **Pillars** — three-up `ÉNERGIE · PERFORMANCE · INNOVATION` block with the orbit-rule separator.
- **Project card** — repeating card pattern for prototypes / past projects.
- **Partner tiers** — five badge seals with descriptions and "Devenir partenaire" CTA.
- **Footer** — ink panel with mark, slogan pillars, and contact.

## Files
| File | Purpose |
|------|---------|
| `index.html` | Renders the full marketing page from the JSX components |
| `Header.jsx` | Fixed top bar |
| `Hero.jsx` | Full-bleed hero |
| `Pillars.jsx` | Three-pillar section |
| `Projects.jsx` | Project cards grid |
| `PartnerTiers.jsx` | Badge tiers section |
| `Footer.jsx` | Ink footer |

All components export to `window` so the main script can compose them.
