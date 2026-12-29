export type SkillIconKey =
  | "flutter"
  | "dart"
  | "bloc"
  | "cubit"
  | "provider"
  | "firebase"
  | "firestore"
  | "supabase"
  | "appwrite"
  | "imagekit"
  | "hive"
  | "sqlite"
  | "strapi"
  | "gemini"
  | "firebase-ai"
  | "chatgpt"
  | "git"
  | "github"
  | "vscode"
  | "antigravity"
  | "trae";

export interface SkillItem {
  name: string;
  iconKey: SkillIconKey;
  note: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  items: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "mobile",
    index: "01",
    title: "Mobile Development",
    description:
      "Cross-platform mobile UI, reactive state management, and structured application layers.",
    items: [
      { name: "Flutter", iconKey: "flutter", note: "Cross-platform UI" },
      { name: "Dart", iconKey: "dart", note: "Core language" },
      { name: "BLoC", iconKey: "bloc", note: "Event-driven state" },
      { name: "Cubit", iconKey: "cubit", note: "Lightweight state" },
      { name: "Provider", iconKey: "provider", note: "Dependency & state" },
    ],
  },
  {
    id: "backend",
    index: "02",
    title: "Backend & Database",
    description:
      "Cloud synchronization, offline-first caching, relational storage, and headless content.",
    items: [
      { name: "Firebase", iconKey: "firebase", note: "Auth & cloud services" },
      { name: "Firestore", iconKey: "firestore", note: "Realtime NoSQL" },
      { name: "Supabase", iconKey: "supabase", note: "Postgres & auth" },
      { name: "Appwrite", iconKey: "appwrite", note: "Open-source BaaS" },
      { name: "ImageKit", iconKey: "imagekit", note: "Media CDN & storage" },
      { name: "Hive", iconKey: "hive", note: "Fast local storage" },
      { name: "SQLite", iconKey: "sqlite", note: "Relational persistence" },
      { name: "Strapi", iconKey: "strapi", note: "Headless CMS" },
    ],
  },
  {
    id: "ai",
    index: "03",
    title: "AI & Tools",
    description:
      "Practical AI integration in mobile workflows and daily engineering exploration.",
    items: [
      { name: "Gemini AI", iconKey: "gemini", note: "Multimodal inference" },
      { name: "Firebase AI Logic", iconKey: "firebase-ai", note: "Client AI SDK" },
      { name: "ChatGPT", iconKey: "chatgpt", note: "Research & ideation" },
    ],
  },
  {
    id: "devtools",
    index: "04",
    title: "Development Tools",
    description:
      "Version control, modern editors, and AI-assisted development environments.",
    items: [
      { name: "Git", iconKey: "git", note: "Version control" },
      { name: "GitHub", iconKey: "github", note: "Code hosting" },
      { name: "VS Code", iconKey: "vscode", note: "Primary editor" },
      { name: "Antigravity", iconKey: "antigravity", note: "Agentic IDE" },
      { name: "TRAE", iconKey: "trae", note: "AI coding IDE" },
    ],
  },
];
