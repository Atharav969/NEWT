import { cn } from "@/lib/utils";

export function SectionLabel({ text, className }: { text: string; className?: string }) {
  return (
    <div className={cn("font-mono text-[11px] uppercase tracking-widest text-grey-500", className)}>
      {text}
    </div>
  );
}
