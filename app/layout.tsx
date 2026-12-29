import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { MotionProvider } from "@/components/motion-provider";
import { profile } from "@/data/profile";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${profile.name} — ${profile.title}`,
    template: `%s · ${profile.name}`,
  },
  description:
    "Personal developer portfolio of Xojiakbar G'ulomov — Software Developer & Aspiring AI Engineer based in Tashkent, Uzbekistan. Featuring Word Snap, SetLog, and Mosque Way.",
  keywords: [
    "Xojiakbar G'ulomov",
    "Software Developer",
    "Flutter Developer",
    "AI Engineer",
    "Dart",
    "Mobile App Developer",
    "Tashkent",
    "Word Snap",
    "SetLog",
    "Mosque Way",
  ],
  authors: [{ name: profile.name, url: profile.links.github.href }],
  openGraph: {
    title: `${profile.name} — ${profile.title}`,
    description: profile.heroDescription,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.title}`,
    description: profile.heroDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#090909] text-[#F5F5F5] antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
