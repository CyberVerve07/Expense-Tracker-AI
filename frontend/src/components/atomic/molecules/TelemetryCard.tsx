"use client";

import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import type { ReactNode } from "react";

interface TelemetryCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  icon?: ReactNode;
  valueClassName?: string;
  progressValue?: number;
  className?: string;
}

export function TelemetryCard({
  label,
  value,
  subtext,
  icon,
  valueClassName,
  progressValue,
  className,
}: TelemetryCardProps) {
  return (
    <div
      className={cn(
        "p-4 rounded-2xl bg-[#FFFDF9] border border-[#E2D9C8] shadow-[0_2px_8px_rgba(28,25,23,0.04)]",
        className
      )}
    >
      <div className="flex items-center gap-2 text-stone-500 text-[10px] font-bold uppercase tracking-widest">
        {icon}
        <span>{label}</span>
      </div>
      <p className={cn("text-xl sm:text-2xl font-outfit font-bold tracking-tight tabular-nums text-stone-900 mt-1", valueClassName)}>
        {value}
      </p>
      {typeof progressValue === "number" && (
        <Progress value={progressValue} className="h-2 mt-2.5 bg-[#EFE8DA]" />
      )}
      {subtext && <p className="text-[11px] text-stone-500 mt-1.5">{subtext}</p>}
    </div>
  );
}
