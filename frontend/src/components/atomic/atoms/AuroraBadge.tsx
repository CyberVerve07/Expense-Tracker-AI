"use client";

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export type AuroraTone = "cyan" | "emerald" | "indigo" | "rose" | "amber";

const toneStyles: Record<AuroraTone, string> = {
  cyan: "border-cyan-400/30 bg-cyan-500/10 text-cyan-300",
  emerald: "border-emerald-400/30 bg-emerald-500/10 text-emerald-300",
  indigo: "border-indigo-400/30 bg-indigo-500/10 text-indigo-300",
  rose: "border-rose-400/30 bg-rose-500/10 text-rose-300",
  amber: "border-amber-400/30 bg-amber-500/10 text-amber-300",
};

interface AuroraBadgeProps {
  children: ReactNode;
  tone?: AuroraTone;
  className?: string;
}

export function AuroraBadge({ children, tone = "cyan", className }: AuroraBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-xs font-bold uppercase tracking-wider",
        toneStyles[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
