"use client";

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import type { AuroraTone } from "./AuroraBadge";

const iconToneStyles: Record<AuroraTone, string> = {
  cyan: "bg-cyan-500/15 border-cyan-400/30 text-cyan-300",
  emerald: "bg-emerald-500/15 border-emerald-400/30 text-emerald-300",
  indigo: "bg-indigo-500/15 border-indigo-400/30 text-indigo-300",
  rose: "bg-rose-500/15 border-rose-400/30 text-rose-300",
  amber: "bg-amber-500/15 border-amber-400/30 text-amber-300",
};

const sizeStyles = {
  sm: "p-1.5 rounded-lg",
  md: "p-2.5 rounded-xl",
  lg: "p-3.5 rounded-2xl",
};

interface NeonIconBoxProps {
  children: ReactNode;
  tone?: AuroraTone;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function NeonIconBox({
  children,
  tone = "cyan",
  size = "md",
  className,
}: NeonIconBoxProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center justify-center border shrink-0",
        iconToneStyles[tone],
        sizeStyles[size],
        className
      )}
    >
      {children}
    </div>
  );
}
