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
        "glass-card border-[#E2D9C8] bg-[#FFFDF9]",
        radiusMap[radius],
        interactive && "hover:border-[#C7B99E] hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-8px_rgba(28,25,23,0.10)] transition-all duration-200",
        className
      )}
    >
      {children}
    </div>
  );
}
