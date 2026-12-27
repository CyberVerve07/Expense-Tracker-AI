"use client";

import type { ReactNode } from "react";
import { GlassSurface, NeonIconBox, type AuroraTone } from "../atoms";

interface FeatureTileProps {
  icon?: ReactNode;
  title: string;
  description: string;
  tone?: AuroraTone;
  preview?: ReactNode;
}

export function FeatureTile({
  icon,
  title,
  description,
  tone = "cyan",
  preview,
}: FeatureTileProps) {
  return (
    <GlassSurface interactive radius="3xl" className="p-6 flex flex-col justify-between bg-[#F8FAFC]/70">
      {preview ? (
        <div className="mb-6 rounded-2xl bg-slate-100/80 border border-slate-200/80 p-4 overflow-hidden">
          {preview}
        </div>
      ) : (
        icon && (
          <NeonIconBox
            tone={tone}
            size="md"
            className="mb-4 w-fit"
          >
            {icon}
          </NeonIconBox>
        )
      )}
      <div className="text-center px-2">
        <h3 className="text-lg font-outfit font-bold tracking-tight text-slate-900 mb-1.5">
          {title}
        </h3>
        <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
      </div>
    </GlassSurface>
  );
}
