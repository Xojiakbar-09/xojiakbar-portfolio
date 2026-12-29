import { Reveal } from "@/components/reveal";
import { ScrollRevealText } from "@/components/scroll-reveal-text";
import { SectionHeader } from "@/components/section-header";
import { profile } from "@/data/profile";

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-white/[0.08] bg-[#0D0D0D] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="01"
            eyebrow="About Me"
            title="Focused on fundamentals and real products."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <ScrollRevealText
              text={profile.about.heading}
              className="font-heading text-2xl font-medium leading-snug tracking-tight sm:text-3xl"
            />

            <Reveal delay={0.1}>
              <dl className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
                {profile.about.facts.map((fact) => (
                  <div key={fact.label} className="bg-[#121212] p-4">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#737373]">
                      {fact.label}
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-[#F5F5F5]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <div className="space-y-5 lg:col-span-7">
            {profile.about.paragraphs.map((paragraph, index) => (
              <Reveal key={index} delay={0.08 * (index + 1)}>
                <p className="text-base leading-relaxed text-[#A3A3A3] sm:text-[17px]">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
