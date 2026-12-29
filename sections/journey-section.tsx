import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { StatusBadge } from "@/components/status-badge";
import { journeyMilestones } from "@/data/journey";
import { cn } from "@/lib/utils";

export function JourneySection() {
  return (
    <section
      id="journey"
      className="scroll-mt-20 border-b border-white/[0.08] bg-[#090909] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="04"
            eyebrow="My Journey"
            title="Learning through building."
            description="Verified milestones since starting Flutter and Dart in April 2026."
          />
        </Reveal>

        <div className="relative mt-12 space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[11px] before:w-px before:bg-white/[0.1] sm:before:left-[15px]">
          {journeyMilestones.map((milestone, index) => (
            <Reveal key={milestone.id} delay={index * 0.06}>
              <div className="relative pl-9 sm:pl-12">
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-6 left-[5px] flex h-3.5 w-3.5 items-center justify-center rounded-full border bg-[#090909] sm:left-[9px]",
                    milestone.status === "In Progress"
                      ? "border-[#F5F5F5]"
                      : milestone.status === "Completed"
                        ? "border-white/40"
                        : "border-dashed border-white/25"
                  )}
                >
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      milestone.status === "In Progress"
                        ? "bg-[#F5F5F5]"
                        : milestone.status === "Completed"
                          ? "bg-white/50"
                          : "bg-white/20"
                    )}
                  />
                </span>

                <article
                  className={cn(
                    "rounded-2xl border p-6 transition-colors duration-200 sm:p-7",
                    milestone.isPlaceholder
                      ? "border-dashed border-white/[0.16] bg-[#141414]"
                      : "border-white/[0.08] bg-[#141414] hover:border-white/[0.16]"
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#A3A3A3]">
                      {milestone.period}
                    </span>
                    <StatusBadge status={milestone.status} />
                  </div>

                  <h3 className="mt-3 font-heading text-xl font-semibold tracking-tight text-[#F5F5F5] sm:text-2xl">
                    {milestone.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#999999]">
                    {milestone.subtitle}
                  </p>

                  <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#A3A3A3] sm:text-[15px]">
                    {milestone.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {milestone.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border border-white/[0.08] bg-[#1A1A1A] px-2.5 py-1 font-mono text-[11px] text-[#D4D4D4]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
