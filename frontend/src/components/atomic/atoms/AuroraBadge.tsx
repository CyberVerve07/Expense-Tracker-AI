"use client";

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export type AuroraTone = "cyan" | "emerald" | "indigo" | "rose" | "amber";

const toneStyles: Record<AuroraTone, string> = {
  cyan: "border-blue-200 bg-blue-50 text-blue-700",
  emerald: "border-emerald-200 bg-emerald-50 text-emerald-700",
  indigo: "border-indigo-200 bg-indigo-50 text-indigo-700",
  rose: "border-rose-200 bg-rose-50 text-rose-700",
  amber: "border-amber-200 bg-amber-50 text-amber-700",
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
