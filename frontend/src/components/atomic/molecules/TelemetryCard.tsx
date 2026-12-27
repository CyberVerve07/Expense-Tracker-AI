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
        "p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm",
        className
      )}
    >
      <div className="flex items-center gap-2 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
        {icon}
        <span>{label}</span>
      </div>
      <p className={cn("text-xl sm:text-2xl font-outfit font-bold tracking-tight tabular-nums text-slate-900 mt-1", valueClassName)}>
        {value}
      </p>
      {typeof progressValue === "number" && (
        <Progress value={progressValue} className="h-2 mt-2.5 bg-slate-100" />
      )}
      {subtext && <p className="text-[11px] text-slate-500 mt-1.5">{subtext}</p>}
    </div>
  );
}
