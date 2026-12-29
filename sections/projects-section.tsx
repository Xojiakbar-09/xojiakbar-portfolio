import { ArrowRight, ArrowUpRight, FolderGit2 } from "lucide-react";
import Link from "next/link";
import { PhoneMockup } from "@/components/phone-mockup";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { StatusBadge } from "@/components/status-badge";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-white/[0.08] bg-[#0B0B0B] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="03"
            eyebrow="Featured Projects"
            title="Selected mobile applications."
            description="Built in Flutter with structured state management, local persistence, and practical AI integrations."
          />
        </Reveal>

        <div className="mt-12 space-y-8">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.06}>
              <article className="group rounded-2xl border border-white/[0.08] bg-[#141414] p-6 transition-colors duration-300 hover:border-white/[0.18] sm:p-8 lg:p-10">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                  {/* Left: Project metadata, description, stack, links */}
                  <div className="lg:col-span-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#737373]">
                        Project {project.index}
                      </span>
                      <StatusBadge status={project.status} />
                    </div>

                    <h3 className="mt-5 font-heading text-2xl font-semibold tracking-tight text-[#F5F5F5] sm:text-3xl">
                      {project.name}
                    </h3>
                    <p className="mt-1.5 font-mono text-xs text-[#999999]">
                      {project.tagline}
                    </p>

                    <p className="mt-5 text-sm leading-relaxed text-[#A3A3A3] sm:text-[15px]">
                      {project.summary}
                    </p>

                    <ul
                      aria-label={`${project.name} technologies`}
                      className="mt-6 flex flex-wrap gap-2"
                    >
                      {project.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-white/[0.08] bg-[#1B1B1B] px-2.5 py-1 font-mono text-[11px] text-[#D4D4D4]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F5] px-5 py-2.5 text-sm font-medium text-[#090909] transition-all duration-200 hover:bg-[#E5E5E5] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F5F5]"
                      >
                        <span>View Details</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#181818] px-4 py-2.5 font-mono text-xs text-[#E5E5E5] transition-colors hover:border-white/30 hover:bg-[#202020] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F5F5]"
                        >
                          <FolderGit2 className="h-3.5 w-3.5 text-[#999999]" aria-hidden="true" />
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#999999]" aria-hidden="true" />
                        </a>
                      ) : (
                        <span
                          title={project.githubPlaceholderNote}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#181818] px-4 py-2.5 font-mono text-xs text-[#999999]"
                        >
                          <FolderGit2 className="h-3.5 w-3.5 text-[#737373]" aria-hidden="true" />
                          <span>Repo Private / Pending</span>
                        </span>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#181818] px-4 py-2.5 font-mono text-xs text-[#E5E5E5] transition-colors hover:border-white/30"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#999999]" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right: 3 Dark Phone Mockups */}
                  <div className="lg:col-span-7">
                    <div className="rounded-2xl border border-white/[0.06] bg-[#0D0D0D] p-4 sm:p-6">
                      <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 pr-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:pr-0 sm:pb-0 [mask-image:linear-gradient(to_right,black_88%,transparent)] sm:[mask-image:none]">
                        {project.screens.map((screen, screenIndex) => (
                          <div
                            key={screen.id}
                            className={cn(
                              "w-[160px] shrink-0 snap-center sm:w-auto sm:shrink",
                              screenIndex === 1 && "sm:-translate-y-1.5"
                            )}
                          >
                            <PhoneMockup
                              screen={screen}
                              projectName={project.name}
                              priority={index === 0 && screenIndex === 0}
                            />
                          </div>
                        ))}
                      </div>
                      <p className="mt-3 text-right font-mono text-[10px] uppercase tracking-[0.14em] text-[#737373] sm:hidden">
                        Swipe screens →
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
