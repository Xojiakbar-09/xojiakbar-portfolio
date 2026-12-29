import Image from "next/image";
import type { ProjectScreen } from "@/data/projects";
import { cn } from "@/lib/utils";

interface PhoneMockupProps {
  screen: ProjectScreen;
  projectName: string;
  className?: string;
  priority?: boolean;
}

function WireframePreview({ variant }: { variant: ProjectScreen["wireframeVariant"] }) {
  switch (variant) {
    case "scanner":
      return (
        <div className="flex h-full flex-col justify-between p-3.5">
          <div className="flex items-center justify-between">
            <div className="h-2 w-10 rounded-full bg-white/10" />
            <div className="h-5 w-5 rounded-full border border-white/10 bg-white/[0.04]" />
          </div>
          <div className="relative mx-auto flex aspect-square w-4/5 items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.02]">
            <div className="h-12 w-12 rounded-xl border border-white/20 bg-white/[0.06]" />
            <span className="absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-white/40" />
            <span className="absolute top-2 right-2 h-2.5 w-2.5 border-t border-r border-white/40" />
            <span className="absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l border-white/40" />
            <span className="absolute bottom-2 right-2 h-2.5 w-2.5 border-b border-r border-white/40" />
          </div>
          <div className="space-y-2">
            <div className="mx-auto h-2.5 w-16 rounded-full bg-white/15" />
            <div className="mx-auto h-9 w-9 rounded-full border-2 border-white/25 bg-white/10" />
          </div>
        </div>
      );
    case "stickers":
      return (
        <div className="flex h-full flex-col justify-between p-3.5">
          <div className="h-2.5 w-16 rounded-full bg-white/12" />
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
            <div className="mx-auto mb-3 h-16 w-16 rounded-2xl border border-white/15 bg-white/[0.08]" />
            <div className="mx-auto mb-1.5 h-2.5 w-20 rounded-full bg-white/20" />
            <div className="mx-auto h-2 w-14 rounded-full bg-white/10" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="h-7 rounded-lg border border-white/10 bg-white/[0.04]" />
            <div className="h-7 rounded-lg bg-white/15" />
          </div>
        </div>
      );
    case "review":
      return (
        <div className="flex h-full flex-col justify-between p-3.5">
          <div className="flex items-center justify-between">
            <div className="h-2 w-12 rounded-full bg-white/12" />
            <div className="h-2 w-6 rounded-full bg-white/10" />
          </div>
          <div className="space-y-2">
            {[1, 2, 3].map((row) => (
              <div
                key={row}
                className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.03] p-2.5"
              >
                <div className="h-7 w-7 shrink-0 rounded-lg bg-white/10" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-2 w-3/4 rounded-full bg-white/15" />
                  <div className="h-1.5 w-1/2 rounded-full bg-white/10" />
                </div>
              </div>
            ))}
          </div>
          <div className="h-8 rounded-xl border border-white/10 bg-white/[0.05]" />
        </div>
      );
    case "feed":
      return (
        <div className="flex h-full flex-col justify-between p-3.5">
          <div className="flex items-center gap-2">
            <div className="h-5 w-5 rounded-full bg-white/15" />
            <div className="h-2 w-16 rounded-full bg-white/12" />
          </div>
          <div className="space-y-2.5">
            <div className="aspect-[4/3] w-full rounded-xl border border-white/10 bg-white/[0.05]" />
            <div className="flex items-center gap-1.5 rounded-lg border border-white/[0.06] bg-white/[0.03] px-2.5 py-2">
              <div className="h-4 w-4 rounded-full bg-white/15" />
              <div className="flex flex-1 items-center gap-0.5">
                {[40, 75, 50, 90, 60, 80, 45].map((h, i) => (
                  <span
                    key={i}
                    className="w-1 rounded-full bg-white/20"
                    style={{ height: `${Math.round(h / 7)}px` }}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="mx-auto h-7 w-4/5 rounded-full border border-white/10 bg-white/[0.04]" />
        </div>
      );
    case "studio":
      return (
        <div className="flex h-full flex-col justify-between p-3.5">
          <div className="flex justify-between">
            <div className="h-2 w-10 rounded-full bg-white/10" />
            <div className="h-4 w-10 rounded-full bg-white/20" />
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
            <div className="mb-2.5 aspect-square w-full rounded-lg bg-white/[0.05]" />
            <div className="flex gap-1.5">
              <div className="h-5 flex-1 rounded-md bg-white/[0.07]" />
              <div className="h-5 flex-1 rounded-md bg-white/[0.07]" />
            </div>
          </div>
          <div className="flex justify-center gap-2">
            <div className="h-6 w-6 rounded-full bg-white/10" />
            <div className="h-6 w-6 rounded-full bg-white/10" />
            <div className="h-6 w-6 rounded-full bg-white/10" />
          </div>
        </div>
      );
    case "moderation":
      return (
        <div className="flex h-full flex-col justify-between p-3.5">
          <div className="h-2 w-14 rounded-full bg-white/12" />
          <div className="space-y-2">
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
              <div className="mb-2 flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
                <div className="h-2 w-16 rounded-full bg-white/15" />
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/10" />
            </div>
            <div className="ml-4 rounded-xl border border-white/[0.07] bg-white/[0.03] p-2.5">
              <div className="mb-1.5 h-2 w-12 rounded-full bg-white/15" />
              <div className="h-1.5 w-4/5 rounded-full bg-white/10" />
            </div>
          </div>
          <div className="h-7 rounded-full border border-white/10 bg-white/[0.03]" />
        </div>
      );
    case "map":
      return (
        <div className="flex h-full flex-col justify-between p-3.5">
          <div className="h-6 rounded-full border border-white/10 bg-white/[0.05]" />
          <div className="relative flex-1 my-2.5 overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.02]">
            <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#ffffff20_1px,transparent_1px)] [background-size:10px_10px]" />
            <div className="absolute top-1/3 left-1/3 h-3 w-3 rounded-full border border-white/50 bg-white/25" />
            <div className="absolute bottom-1/3 right-1/4 h-2.5 w-2.5 rounded-full bg-white/20" />
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" fill="none">
              <path
                d="M36 36 C 48 48, 52 58, 72 64"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
            </svg>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
            <div className="mb-1 h-2 w-20 rounded-full bg-white/15" />
            <div className="h-1.5 w-12 rounded-full bg-white/10" />
          </div>
        </div>
      );
    case "prayer":
      return (
        <div className="flex h-full flex-col justify-between p-3.5">
          <div className="rounded-xl border border-white/10 bg-white/[0.05] p-3 text-center">
            <div className="mx-auto mb-1.5 h-1.5 w-12 rounded-full bg-white/15" />
            <div className="mx-auto h-4 w-16 rounded-md bg-white/20" />
          </div>
          <div className="space-y-1.5">
            {[1, 2, 3, 4, 5].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.025] px-2.5 py-1.5"
              >
                <div className="h-1.5 w-10 rounded-full bg-white/15" />
                <div className="h-1.5 w-7 rounded-full bg-white/10" />
              </div>
            ))}
          </div>
        </div>
      );
    case "qibla":
      return (
        <div className="flex h-full flex-col justify-between p-3.5">
          <div className="mx-auto h-2 w-14 rounded-full bg-white/12" />
          <div className="mx-auto flex aspect-square w-4/5 items-center justify-center rounded-full border border-white/15 bg-white/[0.03]">
            <div className="relative flex h-3/4 w-3/4 items-center justify-center rounded-full border border-dashed border-white/15">
              <div className="h-8 w-0.5 rotate-25 rounded-full bg-white/50" />
              <div className="absolute h-2 w-2 rounded-full bg-white/40" />
            </div>
          </div>
          <div className="mx-auto h-6 w-20 rounded-full border border-white/10 bg-white/[0.04]" />
        </div>
      );
  }
}

export function PhoneMockup({
  screen,
  projectName,
  className,
  priority = false,
}: PhoneMockupProps) {
  return (
    <figure className={cn("group/phone flex flex-col items-center", className)}>
      <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[26px] border border-white/[0.12] bg-[#0B0B0B] p-[5px] shadow-[0_18px_40px_rgba(0,0,0,0.55)] transition-colors duration-300 group-hover/phone:border-white/25">
        {/* Top bezel speaker / dynamic island */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2.5 left-1/2 z-20 h-2.5 w-11 -translate-x-1/2 rounded-full border border-white/[0.06] bg-[#050505]"
        />

        <div className="relative h-full w-full overflow-hidden rounded-[21px] border border-white/[0.06] bg-[#121212]">
          {screen.imageSrc ? (
            <Image
              src={screen.imageSrc}
              alt={`${projectName} — ${screen.label}`}
              fill
              sizes="(max-width: 768px) 160px, 200px"
              priority={priority}
              className="object-cover"
            />
          ) : (
            <div className="flex h-full flex-col pt-6">
              <div className="flex-1">
                <WireframePreview variant={screen.wireframeVariant} />
              </div>
            </div>
          )}
        </div>
      </div>

      <figcaption className="mt-2.5 w-full px-1 text-center font-mono text-[10px] leading-snug tracking-wide text-[#999999]">
        {screen.label}
      </figcaption>
    </figure>
  );
}
