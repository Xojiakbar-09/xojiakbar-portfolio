import { ArrowDownRight, ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";
import { HeroReveal } from "@/components/reveal";
import { profile } from "@/data/profile";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative scroll-mt-20 overflow-hidden border-b border-white/[0.08] pt-14 pb-20 sm:pt-20 sm:pb-24 md:pt-24 md:pb-28"
    >
      {/* Faint architectural grid and subtle neutral ambient spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-70 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_25%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.06)_0%,rgba(255,255,255,0)_70%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <HeroReveal delay={0.02} y={8}>
          <div className="mb-7 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[0.18em] text-[#999999]">
            <span className="inline-flex items-center gap-2.5 text-[#E5E5E5]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F5F5F5]" aria-hidden="true" />
              {profile.heroIntro}
            </span>
            <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{profile.location}</span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span className="whitespace-nowrap">Since {profile.startedLearning}</span>
            </span>
          </div>
        </HeroReveal>

        <HeroReveal delay={0.12} y={18}>
          <h1 className="font-heading text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.03em] text-[#F5F5F5] sm:text-6xl md:text-7xl lg:text-[5.25rem]">
            {profile.name}
          </h1>
        </HeroReveal>

        <HeroReveal delay={0.2} y={16}>
          <p className="mt-5 font-heading text-xl font-normal tracking-tight text-[#D4D4D4] sm:text-2xl md:text-[1.75rem]">
            {profile.title}
          </p>
        </HeroReveal>

        <HeroReveal delay={0.28} y={16}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#999999] sm:text-lg">
            {profile.heroDescription}
          </p>
        </HeroReveal>

        <HeroReveal delay={0.36} y={14}>
          <div className="mt-10 flex flex-wrap items-center gap-3.5">
            <Link
              href="/#projects"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#F5F5F5] px-6 py-3 text-sm font-medium text-[#090909] transition-all duration-200 hover:bg-[#E5E5E5] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F5F5]"
            >
              <span>View My Projects</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#141414] px-6 py-3 text-sm font-medium text-[#F5F5F5] transition-colors duration-200 hover:border-white/30 hover:bg-[#1B1B1B] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F5F5]"
            >
              <Mail className="h-4 w-4 text-[#999999]" aria-hidden="true" />
              <span>Contact Me</span>
            </Link>

            <a
              href={profile.links.github.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Xojiakbar G'ulomov on GitHub"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-[#111111] px-4 py-3 font-mono text-xs text-[#D4D4D4] transition-colors duration-200 hover:border-white/30 hover:text-[#F5F5F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F5F5]"
            >
              <span>github.com/Xojiakbar-09</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </HeroReveal>

        <HeroReveal delay={0.24} y={10}>
          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] sm:mt-14 sm:grid-cols-3">
            <div className="bg-[#0D0D0D] px-5 py-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#737373]">
                Mobile Focus
              </p>
              <p className="mt-1 text-sm font-medium text-[#E5E5E5]">
                Flutter, Dart & Clean UI
              </p>
            </div>
            <div className="bg-[#0D0D0D] px-5 py-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#737373]">
                Architecture & Data
              </p>
              <p className="mt-1 text-sm font-medium text-[#E5E5E5]">
                BLoC, Cubit, Firebase & Hive
              </p>
            </div>
            <div className="bg-[#0D0D0D] px-5 py-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#737373]">
                AI Exploration
              </p>
              <p className="mt-1 text-sm font-medium text-[#E5E5E5]">
                Gemini AI & Firebase AI Logic
              </p>
            </div>
          </div>
        </HeroReveal>
      </div>
    </section>
  );
}
