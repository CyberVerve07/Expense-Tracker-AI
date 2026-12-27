"use client";

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface SectionHeadingProps {
  title: string;
  icon?: ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  title,
  icon,
  subtitle,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2.5",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      <h2 className="text-2xl md:text-3xl font-bold font-outfit flex items-center gap-2.5 text-slate-900">
        {icon}
        <span>{title}</span>
      </h2>
      {subtitle && <p className="text-sm text-slate-600 max-w-xl">{subtitle}</p>}
      <div className="h-1 w-20 bg-gradient-to-r from-blue-600 to-violet-600 rounded-full" />
    </div>
  );
}
