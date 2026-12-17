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
        "p-4 rounded-2xl bg-slate-900/55 border border-white/10 backdrop-blur-xl",
        className
      )}
    >
      <div className="flex items-center gap-2 text-slate-400 text-[10px] font-black uppercase tracking-widest">
        {icon}
        <span>{label}</span>
      </div>
      <p className={cn("text-xl sm:text-2xl font-outfit font-black text-white mt-1", valueClassName)}>
        {value}
      </p>
      {typeof progressValue === "number" && (
        <Progress value={progressValue} className="h-2 mt-2.5 bg-white/10" />
      )}
      {subtext && <p className="text-[11px] text-slate-400 mt-1.5">{subtext}</p>}
    </div>
  );
}
