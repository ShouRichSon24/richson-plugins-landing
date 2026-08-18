import type { Product } from "@/lib/data";
import { cn } from "@/lib/utils";

const BADGE_STYLE: Record<NonNullable<Product["badge"]>, string> = {
  New: "bg-berry text-white",
  Sale: "bg-plum text-white",
  Hot: "bg-coral text-ink-950",
};

interface BadgeProps {
  label: NonNullable<Product["badge"]>;
  className?: string;
}

export default function Badge({ label, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-1 font-pixel text-[9px] uppercase tracking-[0.18em]",
        BADGE_STYLE[label],
        className,
      )}
    >
      {label}
    </span>
  );
}