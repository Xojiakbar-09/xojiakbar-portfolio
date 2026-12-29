export interface SocialLink {
  label: string;
  href: string;
  display: string;
  /** Set to false once you replace the placeholder with your real contact detail. */
  isPlaceholder?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export const profile = {
  name: "Xojiakbar G'ulomov",
  shortName: "Xojiakbar",
  monogram: "XG.",
  heroIntro: "HELLO, I'M",
  title: "Software Developer & Aspiring AI Engineer",
  subtitle: "Software Developer | Exploring AI Engineering",
  heroDescription:
    "I build modern mobile applications and explore the possibilities of Artificial Intelligence through practical projects.",
  location: "Tashkent, Uzbekistan",
  startedLearning: "April 2026",
  roleBadge: "IT Student · Mobile & AI",
  about: {
    heading: "Building to understand, not just to ship.",
    paragraphs: [
      "I am an IT student based in Tashkent, Uzbekistan, who began learning Flutter and Dart in April 2026. What started as curiosity about how mobile interfaces come together quickly turned into building complete, real-world applications.",
      "My focus is on mobile engineering with clean architecture, predictable state management, and restrained UI/UX. Alongside Flutter, I am actively exploring AI Engineering — integrating Gemini AI and Firebase AI Logic into practical user workflows.",
      "I use modern AI development tools thoughtfully as an accelerator, while making it a rule to inspect, understand, and take ownership of every layer of code I ship.",
    ],
    facts: [
      { label: "Location", value: "Tashkent, Uzbekistan" },
      { label: "Started", value: "April 2026" },
      { label: "Primary Stack", value: "Flutter · Dart · Firebase" },
      { label: "Direction", value: "Mobile & AI Engineering" },
    ],
  },
  links: {
    github: {
      label: "GitHub",
      href: "https://github.com/Xojiakbar-09",
      display: "github.com/Xojiakbar-09",
      isPlaceholder: false,
    } satisfies SocialLink,
    telegram: {
      label: "Telegram",
      href: "https://t.me/dev_xojiakbar",
      display: "@dev_xojiakbar",
      isPlaceholder: false,
    } satisfies SocialLink,
    email: {
      label: "Email",
      href: "mailto:gulomovxojiakbar18@gmail.com",
      display: "gulomovxojiakbar18@gmail.com",
      isPlaceholder: false,
    } satisfies SocialLink,
  },
  navItems: [
    { label: "Home", href: "/#home", sectionId: "home" },
    { label: "About", href: "/#about", sectionId: "about" },
    { label: "Skills", href: "/#skills", sectionId: "skills" },
    { label: "Projects", href: "/#projects", sectionId: "projects" },
    { label: "Journey", href: "/#journey", sectionId: "journey" },
    { label: "Contact", href: "/#contact", sectionId: "contact" },
  ] satisfies NavItem[],
  copyrightYear: 2026,
} as const;
