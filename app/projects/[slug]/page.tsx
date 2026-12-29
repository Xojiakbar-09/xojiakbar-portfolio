import { ArrowLeft, ArrowRight, ArrowUpRight, FolderGit2, Layers, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { PhoneMockup } from "@/components/phone-mockup";
import { Reveal } from "@/components/reveal";
import { StatusBadge } from "@/components/status-badge";
import { getProjectBySlug, projects } from "@/data/projects";
import { ContactFooter } from "@/sections/contact-footer";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.name} — ${project.tagline}`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = projects[projectIndex];
  const prevProject =
    projects[(projectIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <div className="min-h-screen bg-[#090909] text-[#F5F5F5]">
      <Navbar />

      <main className="border-b border-white/[0.08]">
        {/* Hero / Overview */}
        <section className="border-b border-white/[0.08] pt-12 pb-16 sm:pt-16 sm:pb-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#999999] transition-colors hover:text-[#F5F5F5]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Projects</span>
              </Link>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#737373]">
                  Case Study {project.index}
                </span>
                <span className="text-white/20" aria-hidden="true">
                  /
                </span>
                <span className="font-mono text-xs text-[#999999]">
                  {project.platform}
                </span>
                <StatusBadge status={project.status} className="ml-auto sm:ml-2" />
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="mt-5 font-heading text-4xl font-semibold tracking-tight text-[#F5F5F5] sm:text-5xl md:text-6xl">
                {project.name}
              </h1>
              <p className="mt-3 font-heading text-xl text-[#D4D4D4] sm:text-2xl">
                {project.tagline}
              </p>
              <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg">
                {project.summary}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F5] px-5 py-2.5 text-sm font-medium text-[#090909] transition-colors hover:bg-[#E5E5E5]"
                  >
                    <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub Repository</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <span
                    title={project.githubPlaceholderNote}
                    className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#141414] px-5 py-2.5 font-mono text-xs text-[#A3A3A3]"
                  >
                    <FolderGit2 className="h-3.5 w-3.5 text-[#737373]" aria-hidden="true" />
                    <span>Repository Private / Pending</span>
                  </span>
                )}

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#141414] px-5 py-2.5 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-white/30"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-4 w-4 text-[#999999]" aria-hidden="true" />
                  </a>
                ) : (
                  project.livePlaceholderNote && (
                    <span className="inline-flex items-center rounded-full border border-white/[0.08] bg-[#121212] px-4 py-2.5 font-mono text-xs text-[#999999]">
                      {project.livePlaceholderNote}
                    </span>
                  )
                )}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Mobile Screenshot Gallery */}
        <section className="border-b border-white/[0.08] bg-[#0D0D0D] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#737373]">
                    Mobile Preview
                  </p>
                  <h2 className="mt-2 font-heading text-2xl font-semibold text-[#F5F5F5] sm:text-3xl">
                    Application Screens
                  </h2>
                </div>
                <p className="font-mono text-xs text-[#999999]">
                  {project.screens.length} Core Flows
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {project.screens.map((screen, index) => (
                <Reveal key={screen.id} delay={index * 0.06}>
                  <div className="flex h-full flex-col items-center rounded-2xl border border-white/[0.08] bg-[#141414] p-6">
                    <div className="w-full max-w-[205px]">
                      <PhoneMockup
                        screen={screen}
                        projectName={project.name}
                        priority={index === 0}
                      />
                    </div>
                    <div className="mt-5 w-full border-t border-white/[0.06] pt-4 text-center">
                      <p className="font-mono text-xs text-[#E5E5E5]">
                        {screen.label}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#999999]">
                        {screen.caption}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Problem, Purpose & Stack */}
        <section className="border-b border-white/[0.08] py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#737373]">
                Problem & Purpose
              </p>
              <h2 className="mt-2 font-heading text-2xl font-semibold text-[#F5F5F5] sm:text-3xl">
                Why it was built
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A3A3A3] sm:text-[17px]">
                {project.problemAndPurpose}
              </p>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="rounded-2xl border border-white/[0.08] bg-[#141414] p-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#737373]">
                  Technologies Used
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-[#1B1B1B] px-3 py-1.5 font-mono text-xs text-[#E5E5E5]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Main Features */}
        <section className="border-b border-white/[0.08] bg-[#0D0D0D] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <div className="mb-8 flex items-center gap-2.5">
                <Sparkles className="h-4 w-4 text-[#999999]" aria-hidden="true" />
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#999999]">
                  Main Features
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {project.features.map((feature, index) => (
                <Reveal key={feature.title} delay={index * 0.05}>
                  <div className="h-full rounded-2xl border border-white/[0.08] bg-[#141414] p-6">
                    <span className="font-mono text-xs text-[#737373]">
                      0{index + 1}
                    </span>
                    <h3 className="mt-2 font-heading text-lg font-semibold text-[#F5F5F5]">
                      {feature.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A3A3A3]">
                      {feature.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Architecture & Technical Decisions */}
        <section className="border-b border-white/[0.08] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <div className="mb-8 flex items-center gap-2.5">
                <Layers className="h-4 w-4 text-[#999999]" aria-hidden="true" />
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#999999]">
                  Architecture & Technical Decisions
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {project.architecture.map((decision, index) => (
                <Reveal key={decision.title} delay={index * 0.05}>
                  <div className="h-full rounded-2xl border border-white/[0.08] bg-[#141414] p-6">
                    <h3 className="font-heading text-lg font-semibold text-[#F5F5F5]">
                      {decision.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A3A3A3]">
                      {decision.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Next / Previous Project Navigation */}
        <section className="bg-[#0B0B0B] py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Link
                href={`/projects/${prevProject.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#141414] p-6 transition-colors hover:border-white/[0.2]"
              >
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#737373]">
                  <ArrowLeft
                    className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                  Previous Project
                </span>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <span className="font-heading text-xl font-semibold text-[#F5F5F5]">
                    {prevProject.name}
                  </span>
                  <StatusBadge status={prevProject.status} />
                </div>
              </Link>

              <Link
                href={`/projects/${nextProject.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#141414] p-6 text-left transition-colors hover:border-white/[0.2] sm:text-right"
              >
                <span className="inline-flex items-center justify-start gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#737373] sm:justify-end">
                  Next Project
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
                <div className="mt-4 flex items-center justify-between gap-3 sm:flex-row-reverse">
                  <span className="font-heading text-xl font-semibold text-[#F5F5F5]">
                    {nextProject.name}
                  </span>
                  <StatusBadge status={nextProject.status} />
                </div>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <ContactFooter showIndex={false} />
    </div>
  );
}
