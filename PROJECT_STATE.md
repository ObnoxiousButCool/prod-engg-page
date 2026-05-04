# Project State
## Status: Product Engineering page complete

## Pages Completed
- Product Engineering — route `/product-engineering` ([src/pages/ProductEngineering.jsx](src/pages/ProductEngineering.jsx))

## Pages In Progress
- none

## Components Created
### Common
- [src/components/common/Navbar.jsx](src/components/common/Navbar.jsx)
- [src/components/common/Footer.jsx](src/components/common/Footer.jsx)

### Reusable
- [src/components/Eyebrow.jsx](src/components/Eyebrow.jsx) — bracketed section label
- [src/components/Button.jsx](src/components/Button.jsx) — primary / secondary / dark / case variants

### Page sections
- [src/components/HeroSection.jsx](src/components/HeroSection.jsx)
- [src/components/Clients.jsx](src/components/Clients.jsx)
- [src/components/MetricsSection.jsx](src/components/MetricsSection.jsx) (also defines `metric-card` inline)
- [src/components/ServiceOfferings.jsx](src/components/ServiceOfferings.jsx) (also defines service item + Card 2 inline)
- [src/components/HowWeWork.jsx](src/components/HowWeWork.jsx) (also defines `how-card` inline)
- [src/components/SuccessStories.jsx](src/components/SuccessStories.jsx) (also defines `success-card` inline)
- [src/components/SoundFamiliar.jsx](src/components/SoundFamiliar.jsx) (also defines `familiar-card` + Card 3 inline)
- [src/components/CTASection.jsx](src/components/CTASection.jsx)

## Assets Extracted
See [asset-manifest.json](asset-manifest.json) for the canonical list. 19 assets total:
- Logos: `logo.png`, `logo-footer.png`
- Brackets: `bracket-red.svg`
- Images: `hero-product-engineering.png`, `card3-bg.png`, `success-1..4.png`, `cta-image.png`, `footer-backdrop.png`
- Vectors: `cta-vector.svg`, `icon-service-default.svg`, `icon-service-active.svg`, `icon-arrow-left.svg`, `icon-arrow-right.svg`
- Social: `icon-linkedin.png`, `icon-x.png`, `icon-facebook.png`

## Fonts
- General Sans (local) at [src/assets/fonts/GeneralSans_Complete/Fonts/WEB/fonts/](src/assets/fonts/GeneralSans_Complete/Fonts/WEB/fonts/) — woff2/woff
- Roboto Serif (local) at [src/assets/fonts/RobotoSerif/](src/assets/fonts/RobotoSerif/) — TTF (Regular, Medium, SemiBold, Bold + Italic 500/600)
- Declared in [src/styles/fonts.css](src/styles/fonts.css)

## Routing Plan
- `/` → redirects to `/product-engineering`
- `/product-engineering` → ProductEngineering page

Future pages will be added under `src/pages/` and registered in [src/main.jsx](src/main.jsx).

## Open Issues
- Tooling: when Vite default port 5173 was in use, the project respects `PORT` env var via [vite.config.js](vite.config.js). `npm run dev` works.
- See [FIGMA_NOTES.md](FIGMA_NOTES.md) for two flagged sections (Card 2 text-character brackets, CTA font replacement).
