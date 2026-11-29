import { Section } from "@/components/section"
import { Tilt } from "@/components/motion"
import { ExternalLink } from "@/components/projects-section"
import { CopyCommandButton } from "@/components/copy-command-button"

type OpenSourcePackageLink = {
  label: string
  href: string
}

type OpenSourcePackage = {
  name: string
  displayName: string
  license: string
  story: string
  tags: string[]
  installCommand: string
  links: OpenSourcePackageLink[]
}

const openSourcePackages: OpenSourcePackage[] = [
  {
    name: "@sohantalukder/react-native-boilerplate",
    displayName: "React Native Boilerplate",
    license: "MIT",
    story:
      "A production-ready starting point that connects TypeScript, navigation, server and client state, localization, secure storage, testing, and a shared UI layer—so teams can start with product work instead of rebuilding the foundation.",
    tags: ["React Native", "TypeScript", "Zustand", "TanStack Query"],
    installCommand: "npm install @sohantalukder/react-native-boilerplate",
    links: [
      {
        label: "npm",
        href: "https://www.npmjs.com/package/@sohantalukder/react-native-boilerplate",
      },
      {
        label: "GitHub",
        href: "https://github.com/sohantalukder/react-native-boilerplate",
      },
      {
        label: "Documentation",
        href: "https://sohantalukder.github.io/react-native-boilerplate/",
      },
    ],
  },
  {
    name: "@sohantalukder/rn-kit",
    displayName: "RN Kit",
    license: "MIT",
    story:
      "Typed, theme-aware React Native primitives for the patterns that products repeat: buttons, inputs, overlays, tokens, and app-level UI helpers. It gives new screens a dependable visual and behavioral foundation.",
    tags: ["UI Components", "Design System", "Theming", "TypeScript"],
    installCommand: "npm install @sohantalukder/rn-kit",
    links: [
      {
        label: "npm",
        href: "https://www.npmjs.com/package/@sohantalukder/rn-kit",
      },
      {
        label: "GitHub",
        href: "https://github.com/sohantalukder/rn-kit",
      },
      {
        label: "Documentation",
        href: "https://rn-kit.vercel.app/",
      },
    ],
  },
  {
    name: "rn-phone-input-field",
    displayName: "Phone Input Field",
    license: "MIT",
    story:
      "A focused international phone input with a searchable country-code picker, country-aware validation, input sanitization, TypeScript support, and light or dark presentation—with no runtime dependencies.",
    tags: ["Phone Input", "Validation", "iOS & Android", "Zero Dependencies"],
    installCommand: "npm install rn-phone-input-field",
    links: [
      {
        label: "npm",
        href: "https://www.npmjs.com/package/rn-phone-input-field",
      },
      {
        label: "GitHub",
        href: "https://github.com/sohantalukder/rn-phone-input-field",
      },
    ],
  },
]

export function OpenSourceSection() {
  return (
    <Section
      id="open-source"
      label="Open source"
      title="Tools other teams can reuse."
      intro="Published React Native packages that turn patterns I kept rebuilding into something anyone can install."
    >
      <ol className="space-y-5">
        {openSourcePackages.map((openSourcePackage) => (
          <li key={openSourcePackage.name}>
            <Tilt max={2.5} className="ember-card grid gap-6 p-7 md:grid-cols-9 md:p-10">
            <div className="md:col-span-4">
              <h3 className="text-3xl font-medium italic tracking-[-0.035em]">{openSourcePackage.displayName}</h3>
              <p className="mt-2 break-words font-mono text-xs text-muted-foreground">{openSourcePackage.name}</p>
              <p className="mt-1 text-xs text-muted-foreground">{openSourcePackage.license} license</p>
            </div>
            <div className="min-w-0 md:col-span-5">
              <p className="max-w-[60ch] leading-relaxed text-foreground/85">{openSourcePackage.story}</p>
              <p className="mt-4 text-sm font-medium">{openSourcePackage.tags.join(" · ")}</p>
              <div className="mt-5 flex items-center justify-between gap-3 rounded-full border border-border bg-background/50 pl-5">
                <code className="min-w-0 overflow-x-auto whitespace-nowrap py-2 font-mono text-xs">{openSourcePackage.installCommand}</code>
                <CopyCommandButton command={openSourcePackage.installCommand} />
              </div>
              <div className="mt-3 flex flex-wrap gap-x-6">
                {openSourcePackage.links.map((link) => (
                  <ExternalLink key={link.label} href={link.href}>{link.label}</ExternalLink>
                ))}
              </div>
            </div>
            </Tilt>
          </li>
        ))}
      </ol>
    </Section>
  )
}
