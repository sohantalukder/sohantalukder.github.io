# Md. Sohan Talukder - Personal Portfolio

A black-and-white, multi-page portfolio built with Next.js, TypeScript and Tailwind CSS, exported as a static site. Before changing anything visual, read [Design system](#-design-system) below.

🌐 **Live Demo**: [https://sohantalukder.github.io/](https://sohantalukder.github.io/)

## ✨ Features

- **Particle portrait hero**: Canvas 2D dots that scatter from the cursor and settle back
- **Dark/Light Mode**: Dark by default, light is the same palette inverted
- **Responsive**: Optimized for all device sizes
- **Blog Integration**: Displays latest articles from Medium
- **Contact Form**: Working contact form for inquiries
- **SEO Optimized**: Built with Next.js for optimal performance
- **Accessible**: WCAG compliant components
- **GitHub Pages**: Automated deployment with GitHub Actions

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Big Shoulders (display), Space Mono (labels), Inter (body) via `next/font`
- **Motion**: CSS keyframes, plus framer-motion for the contact status banner
- **Icons**: Lucide React
- **Theme**: next-themes for dark/light mode
- **Deployment**: GitHub Pages with GitHub Actions

## 📝 Pages

1. **Home** (`/`) - Particle portrait hero, glass panel, engineer stats card
2. **Projects** (`/projects/`) - Project index with a phone that plays each app's screens, open-source packages, side projects
3. **Case studies** (`/projects/<slug>/`) - One page per project from `src/lib/projects.ts`
4. **About** (`/about/`) - Introduction, how I work, experience, toolkit
5. **Writing** (`/writing/`) - Latest Medium articles, fetched at build time
6. **Contact** (`/contact/`) - EmailJS contact form and direct details

## 🚀 Getting Started

### Prerequisites

- Node.js 22
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/sohantalukder/sohantalukder.github.io.git
cd sohantalukder.github.io
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── app/                 # Next.js app directory
│   ├── components/          # React components
│   │   ├── navigation.tsx   # Fixed frame: logo, corner contact, menu pill
│   │   ├── inner-page.tsx   # Breadcrumb + pinned giant title for inner pages
│   │   ├── hero-section.tsx # Home hero
│   │   ├── particle-portrait.tsx # Canvas dot portrait
│   │   └── ...             # Sections, device frame, transitions
│   └── lib/                # Site config and project data
├── public/                 # Static assets
├── .github/
│   └── workflows/
│       ├── ci.yml          # Pull-request validation
│       └── deploy.yml      # Staging-to-production deployment
└── ...
```

## 🎨 Customization

### Personal Information
Update the following files with your information:
- `src/lib/site-config.ts` - Canonical URL, primary name, title, description, social profiles, and shared images
- `src/components/about-section.tsx` - About text and skills
- `src/components/experience-section.tsx` - Work experience and education
- `src/lib/projects.ts` - Projects, case studies and side projects (add new slugs to `scripts/check-seo.mjs` too)
- `src/components/contact-section.tsx` - Contact information

### Styling
- Tokens, type scale and component classes: `src/app/globals.css` (Tailwind v4, no config file)
- The rules for using them: [Design system](#-design-system)

### Blog Integration
`src/lib/medium-rss.ts` reads the Medium RSS feed at build time. If the fetch fails, the Writing page links to Medium instead.

## 📱 Adding Images

- Portrait: `public/sohan-editorial.webp`, a cut-out with transparent background. `scripts/build-portrait.mjs` rebuilds it from `assets/source/`.
- Project screenshots: `public/projects/<slug>/<n>.webp`, plain app screens at 600 x 1299 with no device frame and no letterboxing. The site draws the phone around them.

## 🎨 Design system

Read this before changing anything visual. It applies to people and to AI coding tools. `PRODUCT.md` holds who the site is for; this section holds how it looks. When a change would break a rule here, ask the owner first.

### Look

Monochrome only: black, white and greys, with no accent colour. Dark mode is the default and light mode is the same palette inverted. The fixed backdrop is a fine dot grid with a hairline cross through the centre of the screen and a few drifting dust specks.

The look started from the Axevia portfolio theme and has been reworked since. Keep it, but never copy that theme's code, images or text.

### Tokens

All colours come from CSS variables in `src/app/globals.css`, exposed to Tailwind as `bg-background`, `text-foreground`, `text-muted-foreground`, `text-faint`, `bg-card`, `bg-accent`, `border-border` and `text-destructive`. Do not hard-code colours in components. The two exceptions are the phone frame in `device-frame.tsx` and the always-black surfaces it uses.

Text in `text-faint` and `text-muted-foreground` passes WCAG AA (4.5:1) on both backgrounds. Check contrast again if you change either value.

### Type

| Role | Face | Where |
|---|---|---|
| Display | Big Shoulders, weight 700, uppercase. Loaded with the `opsz` axis so large sizes use the narrow Display cut | Classes `display-xl` (page titles), `display-lg` (section headings), `display-md` (project names), `display-sm` (card titles) |
| Labels and data | Space Mono, small caps-style tracking | Class `label-mono`, nav, meta lines, form labels |
| Body | Inter, weight 300 | Class `lead` for paragraphs |

Use the display classes instead of raw font sizes, and keep display text at 6rem or below.

### Components

Component classes live in `@layer components` in `globals.css`, so a Tailwind utility on the same element can override them. Reuse them before writing new styles:

- `pill`: rounded mono tag for tech stacks and categories
- `btn-frame`: framed mono button for primary actions
- `link-mono` with a `link-arrow` icon: mono text links
- `glass`: the hero panel; it blurs the portrait behind it on purpose
- `dot-card`: grid cell whose hover fills with a dot pattern
- `corner-frame`: corner brackets for square boxes only, never for rounded screenshots
- `leader`: dotted line between a label and its value
- `contact-input`: underline form field

`Section` (`src/components/section.tsx`) opens every content section: a full-width rule, a `display-lg` heading and an optional `lead` intro. Do not put small labels, eyebrows or numbers above headings. Numbers are fine only where order means something, such as the project index or the "How I work" steps.

`InnerPage` (`src/components/inner-page.tsx`) wraps every page except Home. It renders the breadcrumb and the page's only `h1`, pinned top-right on large screens.

### Frame

`navigation.tsx` renders the fixed frame on every page: `sohan.dev` top-left, a "Say hello" email block in a corner, and the menu pill. On Home the pill sits top-right and the email bottom-right. On other pages the pill sits bottom-right, and the email and Dhaka local time sit bottom-left. Soft fades behind the frame keep scrolled text readable. The menu keeps its accessibility behaviour: a `nav` landmark, focus moved into the menu, everything else inert while it is open, and Escape or an outside click to close.

### Home hero

The owner approved this layout and rejected replacements, so change it only when asked:

- A whole particle portrait (`particle-portrait.tsx`), never cropped or split into unrelated pieces.
- A left glass panel with "MOBILE" in outline over "ENGINEER" in solid, the `[ React Native · Flutter · Open source ]` tagline, the intro and a scrolling ticker.
- A right "Engineer stats" card with corner brackets.

Things that were tried on the hero and rejected: a phone-morph toggle, an iOS-settings style info list, a "Now shipping" notification card, and a top status bar.

The portrait maps dot size to brightness on dark backgrounds and to darkness on light ones, so it reads like a print in both themes. Keep that mapping if you touch the sampler.

### Screens and imagery

Project screenshots show inside `DeviceFrame`, a drawn phone whose screen keeps the 600 x 1299 ratio, so nothing gets cropped. New screenshots must match that size and have no bars or baked-in device frame.

### Motion

- Entrances are CSS (`rise` with a `--d` delay, `fade-in-slow`). They play without JavaScript.
- Page changes use the app-launch transition in `page-transition.tsx`: a panel grows out of the clicked link, then the new page fades in.
- The cursor ring (`cursor.tsx`) is decorative and only shows for a mouse.
- Everything respects `prefers-reduced-motion`. The portrait draws one still frame, and the ticker, dust and transitions stop.

### Checks before you finish

1. `npm run verify` passes (lint, types, build, `scripts/check-seo.mjs`).
2. Every page has exactly one `h1`.
3. Screenshot the change in dark, light and at phone width (390px) before calling it done.

## 🚀 Deployment

### GitHub Pages (Current Setup)

This portfolio is automatically deployed to GitHub Pages using GitHub Actions. Here's how it works:

1. **Automatic Deployment**: Every push to the `staging` branch triggers the production workflow
2. **Pull Request Validation**: Pull requests targeting `staging` run lint, type checks, the production build, and SEO export checks without deploying
3. **Build Process**: GitHub Actions builds the Next.js app as a static site
4. **Live Site**: The site is deployed to [https://sohantalukder.github.io/](https://sohantalukder.github.io/)

#### To deploy your own version:

1. Fork this repository
2. Enable GitHub Pages in your repository settings:
   - Go to Settings → Pages
   - Under "Source", select "GitHub Actions"
3. Merge reviewed changes into the `staging` branch
4. GitHub Actions will verify and deploy the static export

#### Manual Build for Testing:
```bash
npm run verify # Lints, type-checks, builds, and validates SEO output
```

## ⚙️ GitHub Actions Workflow

The deployment is handled by `.github/workflows/deploy.yml` which:
- Installs Node.js 22 and dependencies
- Runs the full verification pipeline
- Deploys to GitHub Pages
- Runs only on pushes to `staging`

Pull requests are handled by `.github/workflows/ci.yml`. They run the same verification pipeline but never receive GitHub Pages write permissions and cannot deploy production.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 💬 Contact

**Md. Sohan Talukder**
- 🌐 Website: [https://sohantalukder.github.io/](https://sohantalukder.github.io/)
- 💼 GitHub: [@sohantalukder](https://github.com/sohantalukder)
- 📝 Medium: [@sohantalukder](https://sohantalukder.medium.com)
- 💼 LinkedIn: [sohantalukder](https://linkedin.com/in/sohantalukder)

---

⭐ **Star this repo if you found it helpful!**

## 🔧 Troubleshooting

### Common Issues:
1. **Build Errors**: Make sure all dependencies are installed with `npm install`
2. **GitHub Pages Not Updating**: Check the Actions tab for deployment status
3. **Images Not Loading**: Ensure images are in the `public/` directory
4. **Styling or SEO Issues**: Run `npm run verify` locally to validate the production export

### Environment Setup:
- Node.js version: 22
- Next.js: 15.5.14
- Static export enabled for GitHub Pages compatibility
