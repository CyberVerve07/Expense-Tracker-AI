"use client";

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import type { AuroraTone } from "./AuroraBadge";

const iconToneStyles: Record<AuroraTone, string> = {
  cyan: "bg-blue-100/80 border-blue-200 text-blue-600",
  emerald: "bg-emerald-100/80 border-emerald-200 text-emerald-600",
  indigo: "bg-violet-100/80 border-violet-200 text-violet-600",
  rose: "bg-rose-100/80 border-rose-200 text-rose-600",
  amber: "bg-amber-100/80 border-amber-200 text-amber-600",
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
