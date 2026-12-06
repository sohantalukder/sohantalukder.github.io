import { Section } from "@/components/section"
import { ExternalLink } from "@/components/external-link"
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
      title="Tools other teams can reuse"
      intro="Published React Native packages that turn patterns I kept rebuilding into something anyone can install."
    >
      <ol className="grid border-l border-t border-border lg:grid-cols-3">
        {openSourcePackages.map((openSourcePackage) => (
          <li key={openSourcePackage.name} className="dot-card flex flex-col border-b border-r border-border p-6 sm:p-8">
            <h3 className="display-sm">{openSourcePackage.displayName}</h3>
            <p className="mt-1 break-words font-mono text-[0.7rem] text-faint">{openSourcePackage.name} · {openSourcePackage.license}</p>
            <p className="lead mt-4 text-[0.95rem]">{openSourcePackage.story}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {openSourcePackage.tags.map((tag) => (
                <li key={tag} className="pill">{tag}</li>
              ))}
            </ul>
            <div className="mt-auto pt-6">
              <div className="flex items-center justify-between gap-3 rounded-sm border border-border bg-background/60 pl-4">
                <code className="min-w-0 overflow-x-auto whitespace-nowrap py-2 font-mono text-[0.7rem]">{openSourcePackage.installCommand}</code>
                <CopyCommandButton command={openSourcePackage.installCommand} />
              </div>
              <div className="mt-2 flex flex-wrap gap-x-5">
                {openSourcePackage.links.map((link) => (
                  <ExternalLink key={link.label} href={link.href}>{link.label}</ExternalLink>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
