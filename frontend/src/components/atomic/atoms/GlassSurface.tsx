"use client";

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface GlassSurfaceProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  radius?: "xl" | "2xl" | "3xl";
}

const radiusMap = {
  xl: "rounded-xl",
  "2xl": "rounded-2xl",
  "3xl": "rounded-3xl",
};

export function GlassSurface({
  children,
  className,
  interactive = false,
  radius = "3xl",
}: GlassSurfaceProps) {
  return (
    <div
      className={cn(
        "glass-card border-slate-200/90",
        radiusMap[radius],
        interactive && "hover:border-blue-300 hover:shadow-[0_12px_32px_-8px_rgba(37,99,235,0.12)] transition-all duration-300",
        className
      )}
    >
      {children}
    </div>
  );
}
