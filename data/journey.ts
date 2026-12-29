export type MilestoneStatus = "Completed" | "In Progress" | "Upcoming";

export interface JourneyMilestone {
  id: string;
  period: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  status: MilestoneStatus;
  /** Mark true for future/editable milestones in data/journey.ts. */
  isPlaceholder?: boolean;
}

export const journeyMilestones: JourneyMilestone[] = [
  {
    id: "started-flutter",
    period: "April 2026",
    title: "Started Learning Flutter & Dart",
    subtitle: "Foundation in Tashkent, Uzbekistan",
    description:
      "Began my programming journey focusing on Dart fundamentals, Flutter widget trees, responsive layouts, and understanding how mobile applications are structured from scratch.",
    tags: ["Dart", "Flutter", "Mobile UI"],
    status: "Completed",
  },
  {
    id: "real-world-apps",
    period: "2026",
    title: "Building Real-World Flutter Applications",
    subtitle: "Architecture, State Management & Persistence",
    description:
      "Moved from exercises to shipping full multi-screen applications like Mosque Way — applying BLoC and Cubit state management, Hive local caching, Firebase services, and clean folder architecture.",
    tags: ["BLoC", "Cubit", "Firebase", "Hive"],
    status: "Completed",
  },
  {
    id: "exploring-ai",
    period: "2026 — Present",
    title: "Exploring AI Engineering in Mobile Apps",
    subtitle: "Word Snap & SetLog",
    description:
      "Integrating Gemini AI and Firebase AI Logic into practical mobile experiences — from visual vocabulary recognition in Word Snap to AI content moderation in SetLog — while reading and understanding the underlying code.",
    tags: ["Gemini AI", "Firebase AI Logic", "Clean Architecture"],
    status: "In Progress",
  },
  // TODO: Update date, title, and details as new milestones are reached
  {
    id: "next-milestone",
    period: "Upcoming",
    title: "Next Engineering Chapter",
    subtitle: "Production Mobile & Applied AI",
    description:
      "Continuing to deepen mobile software architecture, AI agent/model integrations, and real-world product engineering through upcoming releases and collaboration.",
    tags: ["Flutter", "AI Engineering"],
    status: "Upcoming",
    isPlaceholder: true,
  },
];
