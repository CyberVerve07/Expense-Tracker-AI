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
        "glass-card border-white/10",
        radiusMap[radius],
        interactive && "hover:border-cyan-400/30 transition-all duration-300",
        className
      )}
    >
      {children}
    </div>
  );
}
