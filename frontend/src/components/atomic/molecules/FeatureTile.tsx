"use client";

import type { ReactNode } from "react";
import { GlassSurface, NeonIconBox, type AuroraTone } from "../atoms";

interface FeatureTileProps {
  icon: ReactNode;
  title: string;
  description: string;
  tone?: AuroraTone;
}

export function FeatureTile({
  icon,
  title,
  description,
  tone = "cyan",
}: FeatureTileProps) {
  return (
    <GlassSurface interactive radius="2xl" className="p-6 group">
      <NeonIconBox
        tone={tone}
        size="md"
        className="mb-4 group-hover:scale-105 transition-transform duration-300"
      >
        {icon}
      </NeonIconBox>
      <h3 className="text-lg font-outfit font-bold text-slate-900 mb-1.5">{title}</h3>
      <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
    </GlassSurface>
  );
}
