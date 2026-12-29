export type ProjectStatus = "In Progress" | "Completed";

export interface ProjectScreen {
  id: string;
  label: string;
  caption: string;
  /**
   * Drop real screenshots into `public/images/projects/` and set `imageSrc`
   * (e.g. "/images/projects/word-snap-1.png") to replace the wireframe placeholder.
   */
  imageSrc: string | null;
  expectedPath: string;
  wireframeVariant: "scanner" | "stickers" | "review" | "feed" | "studio" | "moderation" | "map" | "prayer" | "qibla";
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ArchitectureDecision {
  title: string;
  detail: string;
}

export interface Project {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  status: ProjectStatus;
  platform: string;
  summary: string;
  problemAndPurpose: string;
  technologies: string[];
  githubUrl: string | null;
  githubPlaceholderNote?: string;
  liveUrl: string | null;
  livePlaceholderNote?: string;
  features: ProjectFeature[];
  architecture: ArchitectureDecision[];
  screens: ProjectScreen[];
}

export const projects: Project[] = [
  {
    slug: "word-snap",
    index: "01",
    name: "WORD SNAP",
    tagline: "Visual Vocabulary & AI Sticker Learning",
    status: "In Progress",
    platform: "Flutter · iOS & Android",
    summary:
      "A Flutter visual vocabulary application that captures objects via camera, uses AI to recognize them, and converts them into vocabulary stickers with pronunciation support.",
    problemAndPurpose:
      "Memorizing isolated word lists makes language retention slow and disconnected from daily life. Word Snap connects vocabulary directly to objects in the learner's surroundings by turning real-world camera captures into interactive, collectible study cards and cutout stickers.",
    technologies: [
      "Flutter",
      "Dart",
      "Firebase",
      "Gemini AI",
      "BLoC",
      "Hive",
      "GoRouter",
    ],
    githubUrl: "https://github.com/Xojiakbar-09/word-snap",
    liveUrl: null,
    livePlaceholderNote: "Demo coming soon",
    features: [
      {
        title: "AI Camera Object Recognition",
        description:
          "Captures real-world objects through an interactive camera scanner overlay and identifies vocabulary words using Gemini AI via Firebase AI Logic.",
      },
      {
        title: "Vocabulary Cutout Stickers",
        description:
          "Isolates captured subjects into clean, shareable visual stickers with background removal and custom crop controls.",
      },
      {
        title: "Pronunciation & Audio Practice",
        description:
          "Integrates text-to-speech pronunciation support and quota-guarded audio playback so learners hear natural word usage.",
      },
      {
        title: "Review, Story Mode & Limits",
        description:
          "Includes a saved vocabulary library, review sessions, contextual story practice, and daily usage limit management.",
      },
    ],
    architecture: [
      {
        title: "Feature-First BLoC Structure",
        detail:
          "Organized around isolated feature modules (scanner, vocabulary, translator, review, limits, auth) with BLoC separating camera and AI events from UI rendering.",
      },
      {
        title: "Hybrid Local & Cloud Persistence",
        detail:
          "Uses Hive for fast local word and sticker storage alongside Firebase Auth, Cloud Firestore, App Check, and Cloud Functions.",
      },
      {
        title: "GoRouter & Localization",
        detail:
          "Centralized declarative routing paired with multi-language localization support and dedicated design system primitives.",
      },
    ],
    screens: [
      {
        id: "ws-1",
        label: "01 / AI Camera Scanner",
        caption: "Live camera viewfinder with object capture & recognition overlay.",
        imageSrc: null,
        expectedPath: "/images/projects/word-snap-1.png",
        wireframeVariant: "scanner",
      },
      {
        id: "ws-2",
        label: "02 / Sticker Studio",
        caption: "Background-removed object sticker paired with translated word.",
        imageSrc: null,
        expectedPath: "/images/projects/word-snap-2.png",
        wireframeVariant: "stickers",
      },
      {
        id: "ws-3",
        label: "03 / Word Review",
        caption: "Saved vocabulary deck with pronunciation playback & story context.",
        imageSrc: null,
        expectedPath: "/images/projects/word-snap-3.png",
        wireframeVariant: "review",
      },
    ],
  },
  {
    slug: "setlog",
    index: "02",
    name: "SETLOG",
    tagline: "Expressive Social Moments with AI Moderation",
    status: "In Progress",
    platform: "Flutter · iOS & Android",
    summary:
      "A Flutter social media application for sharing photos, short videos, music, and custom stickers with AI-powered content moderation.",
    problemAndPurpose:
      "Many social feeds feel cluttered while lacking built-in safety checks before media goes live. SetLog focuses on expressive, multimedia moment sharing—combining photos, short clips, music previews, and stickers—while integrating Firebase AI content moderation directly into the publishing flow.",
    technologies: [
      "Flutter",
      "Dart",
      "BLoC",
      "GoRouter",
      "Cloud Firestore",
      "Firebase Auth",
      "Firebase AI",
    ],
    githubUrl: "https://github.com/Brahm03/share-moment",
    liveUrl: null,
    livePlaceholderNote: "Demo coming soon",
    features: [
      {
        title: "Multimedia Moment Feed",
        description:
          "Supports sharing photos, short videos, music tracks with animated audio waves, and custom stickers in a smooth scrollable feed.",
      },
      {
        title: "AI-Powered Content Moderation",
        description:
          "Uses Firebase AI moderation services before posting to screen media and captions for safer community interactions.",
      },
      {
        title: "Real-Time Chat & Notifications",
        description:
          "Includes direct chat rooms, follower graphs, user profiles, and Firebase Cloud Messaging push notifications.",
      },
      {
        title: "Creator Tools & Media Watermarking",
        description:
          "Dedicated creator flow with sticker attachments, audio integration, and custom watermarking.",
      },
    ],
    architecture: [
      {
        title: "Modular Feature & Core Services",
        detail:
          "Clean separation between feature modules (auth, feed, explore, creator moment, chat, profile) and core services (moderation, push, device sessions, media).",
      },
      {
        title: "BLoC + Repository Pattern",
        detail:
          "Auth, Profile, and Settings BLoCs consume dedicated repository abstractions backed by Firebase Auth and Cloud Firestore.",
      },
      {
        title: "Reactive Real-Time Sync",
        detail:
          "Firestore listeners keep feed moments, chat rooms, and notification badges synchronized across active device sessions.",
      },
    ],
    screens: [
      {
        id: "sl-1",
        label: "01 / Moment Feed",
        caption: "Clean multimedia cards featuring photos, clips, and music tracks.",
        imageSrc: null,
        expectedPath: "/images/projects/setlog-1.png",
        wireframeVariant: "feed",
      },
      {
        id: "sl-2",
        label: "02 / Creator Studio",
        caption: "Composer for attaching music waves, stickers, and captions.",
        imageSrc: null,
        expectedPath: "/images/projects/setlog-2.png",
        wireframeVariant: "studio",
      },
      {
        id: "sl-3",
        label: "03 / AI Safety Check",
        caption: "Pre-publish Firebase AI moderation & real-time social chat.",
        imageSrc: null,
        expectedPath: "/images/projects/setlog-3.png",
        wireframeVariant: "moderation",
      },
    ],
  },
  {
    slug: "mosque-way",
    index: "03",
    name: "MOSQUE WAY",
    tagline: "Mosque Discovery, Routes & Daily Prayer Utility",
    status: "Completed",
    platform: "Flutter · iOS & Android",
    summary:
      "A mosque discovery and Islamic utility application built with Flutter, combining interactive maps, route guidance, prayer schedules, Qibla compass, and Hadith reading.",
    problemAndPurpose:
      "Travelers and daily commuters often need multiple separate apps to find nearby mosques, check accurate prayer times, orient toward the Qibla, and read Hadith. Mosque Way brings these essentials together into a fast, offline-resilient Flutter experience.",
    technologies: [
      "Flutter",
      "Dart",
      "BLoC",
      "Cubit",
      "Mapbox",
      "Firebase",
      "Hive",
    ],
    githubUrl: "https://github.com/Xojiakbar-09/mosque-way",
    liveUrl: null,
    livePlaceholderNote: "Demo coming soon",
    features: [
      {
        title: "Interactive Mosque Map & Search",
        description:
          "Displays nearby mosques on Mapbox using OpenStreetMap Overpass data, complete with search filtering, mosque details, and regional offline caching.",
      },
      {
        title: "Walking & Driving Directions",
        description:
          "Calculates and renders multi-profile routes directly on the map from the user's live location to any selected mosque.",
      },
      {
        title: "Prayer Times & Live Countdown",
        description:
          "Fetches daily prayer schedules via the Aladhan API with selectable calculation methods, Madhhab preferences, and a real-time next-prayer timer.",
      },
      {
        title: "Qibla Compass & Hadith Collection",
        description:
          "Sensor-based Qibla bearing compass with calibration hints, paired with a browsable Hadith reader and liked favorites.",
      },
    ],
    architecture: [
      {
        title: "BLoC & Cubit State Management",
        detail:
          "Uses BLoC and Cubit across map, prayer, clock, qibla, hadith, auth, and settings features with clear repository boundaries.",
      },
      {
        title: "Cache-First Regional Map Data",
        detail:
          "Implements regional Hive mosque caching and lifecycle cache policies to minimize redundant Overpass queries and keep nearby data responsive.",
      },
      {
        title: "Localization & Clean Core",
        detail:
          "Centralized theme constants, custom painters, device language persistence, and modular service utilities in the core layer.",
      },
    ],
    screens: [
      {
        id: "mw-1",
        label: "01 / Mosque Map",
        caption: "Mapbox discovery view with mosque markers and route selection.",
        imageSrc: null,
        expectedPath: "/images/projects/mosque-way-1.png",
        wireframeVariant: "map",
      },
      {
        id: "mw-2",
        label: "02 / Prayer Schedule",
        caption: "Next-prayer countdown card and daily schedule overview.",
        imageSrc: null,
        expectedPath: "/images/projects/mosque-way-2.png",
        wireframeVariant: "prayer",
      },
      {
        id: "mw-3",
        label: "03 / Qibla Compass",
        caption: "Interactive compass dial with bearing indicator and calibration.",
        imageSrc: null,
        expectedPath: "/images/projects/mosque-way-3.png",
        wireframeVariant: "qibla",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
