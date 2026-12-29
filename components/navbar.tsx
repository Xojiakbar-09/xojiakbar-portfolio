"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!isHomePage) {
      return;
    }

    const sectionIds = profile.navItems.map((item) => item.sectionId);
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (docHeight - scrollBottom <= 48) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
        return;
      }

      const triggerY = window.innerHeight * 0.32;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHomePage]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const currentActive = isHomePage
    ? activeSection
    : pathname.startsWith("/projects")
      ? "projects"
      : "";

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#090909]/85 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <Link
          href="/#home"
          className="font-heading text-lg font-semibold tracking-tight text-[#F5F5F5] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5F5F5]"
        >
          {profile.monogram}
        </Link>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-1 md:flex">
          {profile.navItems.map((item) => {
            const isActive = currentActive === item.sectionId;
            return (
              <li key={item.sectionId}>
                <Link
                  href={item.href}
                  onClick={() => {
                    if (isHomePage) setActiveSection(item.sectionId);
                  }}
                  className={cn(
                    "relative px-3.5 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F5F5]",
                    isActive
                      ? "text-[#F5F5F5]"
                      : "text-[#999999] hover:text-[#F5F5F5]"
                  )}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute right-3.5 bottom-1 left-3.5 h-px bg-[#F5F5F5]"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right actions */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={profile.links.github.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#141414] px-3.5 py-1.5 font-mono text-xs text-[#E5E5E5] transition-colors hover:border-white/25 hover:bg-[#1B1B1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F5F5]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#999999]" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-[#141414] text-[#F5F5F5] transition-colors hover:border-white/25 md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#0D0D0D] md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4">
              {profile.navItems.map((item) => {
                const isActive = currentActive === item.sectionId;
                return (
                  <Link
                    key={item.sectionId}
                    href={item.href}
                    onClick={() => {
                      if (isHomePage) setActiveSection(item.sectionId);
                      setMobileOpen(false);
                    }}
                    className={cn(
                      "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors",
                      isActive
                        ? "bg-white/[0.06] text-[#F5F5F5]"
                        : "text-[#999999] hover:bg-white/[0.03] hover:text-[#F5F5F5]"
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F5F5F5]" />
                    )}
                  </Link>
                );
              })}

              <div className="mt-2 border-t border-white/[0.08] pt-3">
                <a
                  href={profile.links.github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-between rounded-lg border border-white/[0.1] bg-[#141414] px-3.5 py-2.5 font-mono text-xs text-[#E5E5E5]"
                >
                  <span>github.com/Xojiakbar-09</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#999999]" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
