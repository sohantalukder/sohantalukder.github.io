export type CaseStudy = {
  challenge: string
  approach: string[]
  result: string
}

export type Project = {
  slug: string
  name: string
  sector: string
  summary: string
  caseStudy: CaseStudy
  stack: { label: string; items: string[] }[]
  screenshots: string[]
  demo?: string
  demoAPP?: string
  demoIOS?: string
}

export const projects: Project[] = [
  {
    slug: "prime-now",
    name: "Prime Now",
    sector: "Fintech",
    summary:
      "A mobile-first banking app from Prime Bank PLC for digital onboarding, everyday money management, payments, savings, and secure card experiences—including Bangladesh's first numberless card.",
    caseStudy: {
      challenge:
        "Bring a bank's onboarding, payments, transfers, savings and cards into one mobile app that customers trust with their money.",
      approach: [
        "Developed secure Flutter journeys across onboarding, account management, payments, transfers, cards, and real-time account activity.",
        "Shipped customer-facing features to a production banking app used by real customers every day.",
      ],
      result: "10K+ Google Play downloads, and the app behind Bangladesh's first numberless card.",
    },
    stack: [
      { label: "Framework", items: ["Flutter", "Dart"] },
      { label: "Platforms", items: ["iOS", "Android"] },
      { label: "Domain", items: ["Digital onboarding", "Payments", "Cards", "Savings"] },
    ],
    screenshots: ["/projects/prime-now/1.webp", "/projects/prime-now/2.webp", "/projects/prime-now/3.webp", "/projects/prime-now/4.webp"],
    demo: "https://primenow.ai/",
    demoAPP: "https://play.google.com/store/apps/details?id=com.primenow.app",
    demoIOS: "https://apps.apple.com/gb/app/prime-now-app/id6759029598",
  },
  {
    slug: "creolytix",
    name: "Creolytix",
    sector: "Risk intelligence",
    summary:
      "An AI-powered resilience platform that turns multi-source risk signals into contextual alerts, interactive maps, and coordinated incident response for assets, travellers, and operations.",
    caseStudy: {
      challenge:
        "Teams responsible for assets, travellers and operations need to see risk as it happens, from many sources, while they are away from a desk.",
      approach: [
        "Built the React Native mobile experience for real-time operational-risk monitoring and AI-assisted incident intelligence.",
        "Delivered alerts, map-based risk context, incident views, and mobile collaboration flows that help teams understand and respond to critical events faster.",
      ],
      result: "Live on iOS and Android as the mobile companion to Europe's first AI-powered resilience ecosystem.",
    },
    stack: [
      { label: "Framework", items: ["React Native"] },
      { label: "Platforms", items: ["iOS", "Android"] },
      { label: "Integrations", items: ["REST API", "Real-time data", "AI integration", "Maps"] },
    ],
    screenshots: ["/projects/creolytix/1.webp", "/projects/creolytix/2.webp", "/projects/creolytix/3.webp"],
    demo: "https://creolytix.io/",
    demoAPP: "https://play.google.com/store/apps/details?id=com.creolytix&hl=en&pli=1",
    demoIOS: "https://apps.apple.com/gb/app/creolytix/id6768271609",
  },
  {
    slug: "salespype",
    name: "SalesPype",
    sector: "CRM",
    summary:
      "An all-in-one CRM that brings lead management, marketing automation, sales pipelines, appointments, calling, and customer conversations into one workspace.",
    caseStudy: {
      challenge:
        "Sales teams juggle leads, calls, campaigns and conversations across tools, and lose follow-ups when they step away from the desktop.",
      approach: [
        "Developed and maintained the cross-platform React Native application for sales teams on iOS and Android.",
        "Built contact, messaging, calling, campaign, and pipeline workflows so teams could follow up with leads and manage conversations on the go.",
      ],
      result: "One mobile workspace for the whole sales pipeline, on both app stores.",
    },
    stack: [
      { label: "Framework", items: ["React Native"] },
      { label: "Platforms", items: ["iOS", "Android"] },
      { label: "Integrations", items: ["REST API", "Calling", "Messaging", "Automation"] },
    ],
    screenshots: [],
    demo: "https://salespype.com/",
    demoAPP: "https://play.google.com/store/apps/details?id=com.salespypeprov2",
    demoIOS: "https://apps.apple.com/us/app/salespype/id1538315340",
  },
  {
    slug: "learnyx",
    name: "Learnyx",
    sector: "EdTech",
    summary:
      "An education platform that makes reading feel like play through character-driven stories, sports challenges, team building, friendly competition, and rewards.",
    caseStudy: {
      challenge:
        "Keep learners aged 8–14 practising reading and math when the practice feels like homework.",
      approach: [
        "Developed the React Native mobile experience for game-based reading and math practice.",
        "Implemented interactive challenges, team building, rewards, and progress tracking for students, parents, and teachers.",
      ],
      result: "Standards-aligned practice that plays like a game, on mobile.",
    },
    stack: [
      { label: "Framework", items: ["React Native"] },
      { label: "Platforms", items: ["Android", "iOS"] },
      { label: "Domain", items: ["Gamification", "Progress tracking", "Rewards"] },
    ],
    screenshots: [],
    demo: "https://www.learnyx.com/",
    demoAPP: "https://play.google.com/store/apps/details?id=com.learnyx.litzone",
    demoIOS: "https://apps.apple.com/us/app/learnix-ai/id6751657270",
  },
  {
    slug: "ftpo",
    name: "FTPO (Find The Perfect Outfits)",
    sector: "Fashion commerce",
    summary:
      "A fashion discovery platform for curated looks from established and emerging designers, with an emphasis on sustainable, diverse, and inclusive brands.",
    caseStudy: {
      challenge:
        "Sustainable and independent fashion brands are scattered across many retailers and hard to discover on a phone.",
      approach: [
        "Developed React Native discovery flows for curated outfits, designer collections, and sustainability-focused fashion content.",
        "Created a streamlined mobile browsing experience for discovering styles, small businesses, and retailers.",
      ],
      result: "Faster discovery of curated looks from independent and established designers.",
    },
    stack: [
      { label: "Framework", items: ["React Native"] },
      { label: "Domain", items: ["E-commerce", "Recommendations", "Curation"] },
    ],
    screenshots: [],
    demo: "https://findtheperfectoutfits.com/",
  },
]

export type SideProject = {
  name: string
  summary: string
  stack: string[]
  github: string
  live?: string
}

export const sideProjects: SideProject[] = [
  {
    name: "Auralume",
    summary: "A private, audio-first music player with search, local files, playlists, personalization, and sound controls.",
    stack: ["Next.js", "TanStack Query", "Zustand", "Tailwind CSS"],
    github: "https://github.com/sohantalukder/auralume-music",
    live: "https://auralume-music-teal.vercel.app",
  },
  {
    name: "Talkiva AI",
    summary: "An AI-powered English speaking companion for practising real-life conversations with real-time feedback.",
    stack: ["TypeScript", "AI"],
    github: "https://github.com/sohantalukder/Talkiva-AI",
  },
  {
    name: "Smart Habit Tracker",
    summary: "A web app for building habits and keeping streaks.",
    stack: ["TypeScript"],
    github: "https://github.com/sohantalukder/smart-habit-tracker",
    live: "https://smart-habit-tracker-one.vercel.app",
  },
  {
    name: "Medibell",
    summary: "A medicine reminder app that keeps you on schedule with timely notifications.",
    stack: ["React Native", "Redux Toolkit", "TanStack Query"],
    github: "https://github.com/sohantalukder/medibell",
  },
  {
    name: "We-Connect",
    summary: "A communication app for messaging, voice calls, and video calls.",
    stack: ["TypeScript", "Real-time"],
    github: "https://github.com/sohantalukder/we-connect",
  },
  {
    name: "Weatherly",
    summary: "A SwiftUI weather app with real-time conditions, detailed forecasts, and alerts.",
    stack: ["Swift", "SwiftUI"],
    github: "https://github.com/sohantalukder/swiftui-weather-app",
  },
]

export function projectPath(project: Project): string {
  return `/projects/${project.slug}/`
}

export function projectLinks(project: Project): { label: string; href: string }[] {
  return [
    project.demo && { label: "Website", href: project.demo },
    project.demoAPP && { label: "Google Play", href: project.demoAPP },
    project.demoIOS && { label: "App Store", href: project.demoIOS },
  ].filter((link): link is { label: string; href: string } => Boolean(link))
}

export function projectPlatforms(project: Project): string {
  return [project.demoIOS && "iOS", project.demoAPP && "Android"].filter(Boolean).join(" · ") || "Mobile"
}
