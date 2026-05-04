# Figma Notes

## Font Flags
- **CTA Section title** (node `I14:2679;6:832`) — Figma specified `Plus Jakarta Sans:SemiBold` with a span using `Roboto Serif`. Replaced with `Roboto Serif` (semibold + semibold italic) per font_rules. See [src/components/CTASection.jsx](src/components/CTASection.jsx).
- **CTA Section body + quote** (nodes `I14:2679;6:833`, `I14:2679;6:837`) — Figma specified `Inter:Medium` / `Inter:Medium Italic`. Replaced with `General Sans` (Medium + Medium Italic) per font_rules. See [src/components/CTASection.jsx](src/components/CTASection.jsx).

## Design Flags
- **Card 2 eyebrow** (node `I14:2628;2:759`) uses literal text `[` `]` characters at 20px in red instead of the standard SVG bracket vector. Implemented exactly as Figma shows (text characters), since rules require exact reproduction. See [src/components/ServiceOfferings.jsx](src/components/ServiceOfferings.jsx).
- **Card 2 heading** (node `I14:2628;2:760`) ends with the literal word "Heading" appended after the italicized phrase — preserved exactly as Figma shows.
- **Eyebrow font sizes vary by section**: 16px in Hero, The Shift, Service Offerings, Proof; 18px in How We Work, Sound Familiar, Proof. Implemented as a `size` prop on the `Eyebrow` component. Eyebrow text colors also vary: `#424242`, `#373737`, `#ffffff`.
- **Hero image area** has a 10px padding offset and absolute positioning at `left: 711px`, exactly mirroring Figma's `60:1161` frame.
- **Metrics panel** has two solid red corner blocks (top-left, bottom-right) with the dark interior offset by `1.63%` top / `1.95%` bottom and `0.77%` left/right — preserved as Figma absolute insets.

## Unresolved Values
- `get_variable_defs` returned an empty object for the Product Engineering frame, so design tokens were derived directly from the design context literals (colors, spacing, typography). All values trace back to Figma; no guessing.

## Section Checklist
- ✅ Navbar (`1:3`) — logo image + 7 nav items + Contact us dark button — implemented at [src/components/common/Navbar.jsx](src/components/common/Navbar.jsx)
- ✅ Hero Section (`14:2610`) — eyebrow + serif title with mixed weights + subtitle + 2 CTAs + image — [src/components/HeroSection.jsx](src/components/HeroSection.jsx)
- ✅ Clients (`14:2611`) — Trusted By + 5 client names — [src/components/Clients.jsx](src/components/Clients.jsx)
- ✅ Metrics Section / The Shift (`14:2612`) — eyebrow + dark panel with red corners + 4 white cards with red left border — [src/components/MetricsSection.jsx](src/components/MetricsSection.jsx)
- ✅ Service Offerings (`14:2615`) — eyebrow + heading + 7 service items list + Card 2 with text bracket eyebrow + paragraph + quote — [src/components/ServiceOfferings.jsx](src/components/ServiceOfferings.jsx)
- ✅ How We Work (`14:2629`) — light grey section with eyebrow + heading + body + 4 white cards — [src/components/HowWeWork.jsx](src/components/HowWeWork.jsx)
- ✅ Success Stories (`14:2643`) — dark section + eyebrow proof + heading + nav arrows + 4 dark cards with images and outline CTA — [src/components/SuccessStories.jsx](src/components/SuccessStories.jsx)
- ✅ Sound Familiar (`14:2665`) — eyebrow + heading + 4 quote cards with red left border + Card 3 with image background — [src/components/SoundFamiliar.jsx](src/components/SoundFamiliar.jsx)
- ⚠️ CTA Section (`14:2679`) — implemented with Roboto Serif + General Sans replacements (Plus Jakarta / Inter were disallowed). All other values exact. — [src/components/CTASection.jsx](src/components/CTASection.jsx)
- ✅ Footer / MainFooter (`6:747`) — backdrop image + 4-column nav + 3 social icons + bottom row — [src/components/common/Footer.jsx](src/components/common/Footer.jsx)
