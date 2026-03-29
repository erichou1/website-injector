import { cn } from "@/lib/utils";

type GlowBorderProps = {
  children: React.ReactNode;
  className?: string;
  surfaceClassName?: string;
};

export function GlowBorder({ children, className, surfaceClassName }: GlowBorderProps) {
  return (
    <div className={cn("glow-border-frame", className)}>
      <div className={cn("glow-border-surface", surfaceClassName)}>{children}</div>
    </div>
  );
}
