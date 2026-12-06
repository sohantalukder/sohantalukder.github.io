# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primary: hiring managers and recruiters deciding whether to interview Md. Sohan Talukder for a mobile engineering role. They skim fast, often from a link in an application or LinkedIn, and need role, seniority and proof within seconds. Secondary: clients wanting an app built, and developers who found his npm packages or Medium posts.

## Product Purpose
Personal portfolio of Md. Sohan Talukder, a software engineer in Dhaka who builds mobile apps in React Native and Flutter. Success is a recruiter moving from the home page into the Projects page and case studies, then contacting him or downloading the CV.

## Positioning
Shipped, real-world mobile products (including Prime Now, the banking app behind Bangladesh's first numberless card, 10K+ Google Play downloads) plus three published open-source React Native packages. Proof is concrete work, not claims.

## Operating Context
Static Next.js export on GitHub Pages (sohantalukder.github.io). Pages: Home, Projects (+ one case study per project), About, Writing (Medium RSS), Contact (EmailJS form). Visitors arrive on desktop and phone.

## Capabilities and Constraints
- Static export only: no server, no runtime API beyond EmailJS and build-time Medium RSS.
- SEO matters: one h1 per page, canonicals, sitemap, `scripts/check-seo.mjs` must pass.
- The home page's first action is "see the projects".

## Brand Commitments
- Monochrome black/white world with Big Shoulders display, Space Mono labels and Inter body, as built across the inner pages (user approved this look).
- The particle-dot portrait of Sohan in the home hero is liked; it must read as a whole face, never cut in half.
- Avoid gimmicks: no phone-morph tricks, fake iOS settings panels or notification cards in the hero; no clutter.
- Must not read as a copy of the Axevia ThemeForest theme the look was inspired by.

## Evidence on Hand
- Portrait with alpha: `public/sohan-editorial.webp` (source in `assets/source/`).
- Projects and case studies: `src/lib/projects.ts` (Prime Now, Creolytix, SalesPype, Learnyx, FTPO) with screenshots in `public/projects/<slug>/` for two of them.
- Experience: Selise Digital Platforms (Oct 2024–present), Orangetoolz, TechVillage, Bangla Puzzle; 4+ years.
- Open source: @sohantalukder/react-native-boilerplate, @sohantalukder/rn-kit, rn-phone-input-field.
- CV: `public/sohan-talukder-cv.pdf`.
- No testimonials, client logos or metrics beyond those in `projects.ts`; do not invent any.

## Product Principles
1. Proof over adjectives: show shipped work and real numbers already on record.
2. A recruiter should know who, what role and where to click within one viewport.
3. Calm and confident over busy: one focal idea per screen.
4. Original: inspired by references, never a recreation of one.
