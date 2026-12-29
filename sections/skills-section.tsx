import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { SkillIcon } from "@/components/skill-icon";
import { skillCategories } from "@/data/skills";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-white/[0.08] bg-[#090909] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="02"
            eyebrow="Tech Stack"
            title="Tools I build with."
            description="A focused set of mobile, backend, AI, and engineering tools used across real projects."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {skillCategories.map((category, categoryIndex) => (
            <Reveal key={category.id} delay={categoryIndex * 0.06}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#141414] p-6 transition-colors duration-200 hover:border-white/[0.16] sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#737373]">
                      {category.index}
                    </span>
                    <span className="font-mono text-[11px] text-[#737373]">
                      {category.items.length} tools
                    </span>
                  </div>

                  <h3 className="mt-3 font-heading text-xl font-semibold tracking-tight text-[#F5F5F5] sm:text-2xl">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#999999]">
                    {category.description}
                  </p>
                </div>

                <ul className="mt-7 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {category.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#1A1A1A] px-3.5 py-2.5 transition-colors duration-200 hover:border-white/[0.18]"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#121212] text-[#E5E5E5]">
                        <SkillIcon iconKey={item.iconKey} className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#F5F5F5]">
                          {item.name}
                        </p>
                        <p className="truncate font-mono text-[11px] text-[#737373]">
                          {item.note}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
