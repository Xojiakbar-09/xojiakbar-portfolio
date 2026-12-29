import { ArrowUpRight, Mail, Send } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Reveal } from "@/components/reveal";
import { profile } from "@/data/profile";

interface ContactFooterProps {
  showIndex?: boolean;
}

export function ContactFooter({ showIndex = true }: ContactFooterProps) {
  const contactCards = [
    {
      key: "github",
      link: profile.links.github,
      icon: <FaGithub className="h-5 w-5 text-[#F5F5F5]" aria-hidden="true" />,
      external: true,
    },
    {
      key: "telegram",
      link: profile.links.telegram,
      icon: <Send className="h-5 w-5 text-[#F5F5F5]" aria-hidden="true" />,
      external: true,
    },
    {
      key: "email",
      link: profile.links.email,
      icon: <Mail className="h-5 w-5 text-[#F5F5F5]" aria-hidden="true" />,
      external: false,
    },
  ];

  return (
    <footer
      id="contact"
      className="scroll-mt-20 bg-[#0D0D0D] pt-20 pb-12 sm:pt-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#999999]">
                {showIndex ? (
                  <>
                    <span className="text-[#F5F5F5]">05</span>
                    <span className="mx-2 text-white/25">/</span>
                  </>
                ) : null}
                <span>Contact</span>
              </p>
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl md:text-[2.75rem]">
                Let&apos;s build something practical.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#999999] sm:text-[15px]">
              Open to connecting with mobile teams, fellow builders, and AI engineering communities.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {contactCards.map(({ key, link, icon, external }, index) => (
            <Reveal key={key} delay={index * 0.05}>
              <a
                href={link.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="group flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#141414] p-6 transition-colors duration-200 hover:border-white/[0.22] hover:bg-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F5F5]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#1A1A1A]">
                    {icon}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#737373] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F5F5]"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-8">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#999999]">
                    {link.label}
                  </span>
                  <p className="mt-1.5 break-all font-heading text-base font-medium text-[#F5F5F5] sm:text-lg">
                    {link.display}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-[#999999]">
            © {profile.copyrightYear} {profile.name}
          </p>
          <p className="font-mono text-xs text-[#737373]">
            {profile.location} · {profile.subtitle}
          </p>
        </div>
      </div>
    </footer>
  );
}
