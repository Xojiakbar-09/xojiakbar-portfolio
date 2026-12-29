import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 border-b border-white/[0.08] pb-8 md:flex-row md:items-end md:justify-between",
        className
      )}
    >
      <div>
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#999999]">
          <span className="text-[#F5F5F5]">{index}</span>
          <span className="mx-2 text-white/25">/</span>
          <span>{eyebrow}</span>
        </p>
        <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl md:text-[2.75rem]">
          {title}
        </h2>
      </div>
      {description && (
        <p className="max-w-md text-sm leading-relaxed text-[#999999] sm:text-[15px]">
          {description}
        </p>
      )}
    </div>
  );
}
