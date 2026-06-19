# divinityscience.com

Marketing website for Divinity Science -- a premium, AI-native health intelligence platform that translates passive biometric telemetry into quantifiable recovery patterns across eight core dimensions of total wellness.

**Production URL:** [divinityscience.com](https://divinityscience.com) (via Cloudflare Pages)
**Staging URL:** [divinity-science.pages.dev](https://divinity-science.pages.dev)


## Stack

| Layer | Technology |
|:------|:-----------|
| Framework | Next.js 16 (static export) |
| Runtime | React 19 |
| Styling | Vanilla CSS (design tokens, 8px grid, custom properties) |
| Scroll | Lenis (smooth scrolling), Intersection Observer (scroll reveals) |
| Hosting | Cloudflare Pages |
| CI/CD | Cloudflare Pages auto-deploy on push to `main` |


## Project Structure

```
app/
  layout.js          Root layout (Inter + Lora fonts, metadata, grain overlay)
  page.js            Page composition (component ordering)
  globals.css        Complete design system (tokens, components, animations)

components/
  Navbar.js          Floating pill navbar, transparent-to-frosted, mobile hamburger
  Hero.js            Split hero with staggered entrance, browser mockup, wave SVG
  LogoWall.js        Trust signal bar (research, security, model, AI)
  B2BPlatform.js     Interactive octagram visualization (8D wellness model)
  Dimensions.js      Two-column numbered card grid (8 dimensions)
  Simulator.js       Interactive companion AI demo with rolling counters
  SocialProof.js     Dark section with animated stat counters
  Careers.js         Careers section with slide-out drawer modal
  Footer.js          Four-column grid footer
  ScrollRevealInit.js  Intersection Observer for scroll-triggered animations
  SmoothScrollInit.js  Lenis smooth scroll initialization

public/
  live_logo.webp     Divinity Science logo
  telemetry_mesh.png Hero background asset
  wellness_hero.png  Hero visual asset
```


## Local Development

```bash
npm install
npm run dev
```

Opens at `http://localhost:3000`.


## Build and Deploy

The site is a fully static export. No server runtime required.

```bash
# Build static output to ./out
npm run build

# Manual deploy (if needed)
npx wrangler pages deploy out --project-name=divinity-science
```

Production deploys happen automatically when commits are pushed to `main` via Cloudflare Pages GitHub integration.


## Design System

The site uses a custom design system defined entirely in `globals.css`:

- **Spacing:** Strict 8px grid (8, 16, 24, 32, 48, 64, 96, 128px)
- **Typography:** Inter (sans-serif body), Lora (serif headings)
- **Color palette:** Warm cream backgrounds, forest green (#006241) primary, gold (#C5A059) accents
- **Shadows:** Three-tier depth system (rest, hover, elevated)
- **Motion:** Scroll-triggered reveals, hero entrance choreography, animated counters
- **Accessibility:** `prefers-reduced-motion` safety net, `:focus-visible` branded states


## Architecture Decisions

**Static export over SSR.** The site has zero dynamic data requirements. Static export produces a directory of HTML/CSS/JS files that can be served from any CDN edge node with no origin server. This gives us sub-50ms TTFB globally via Cloudflare's network.

**Vanilla CSS over Tailwind.** The design system uses custom properties and semantic class names rather than utility classes. This keeps the HTML readable, makes the design token system explicit, and avoids the build-time dependency. The entire stylesheet is ~35KB uncompressed.

**Lenis over native scroll.** Native CSS `scroll-behavior: smooth` doesn't provide easing control. Lenis gives us physics-based momentum scrolling with configurable duration and easing curves, which is noticeable on Windows/Chrome where native scroll feels mechanical.

**Intersection Observer over scroll-driven animations.** CSS `animation-timeline: view()` has limited browser support (no Safari as of mid-2025). The Intersection Observer fallback ensures consistent scroll-reveal behavior across all browsers while remaining ~1KB of JS.
