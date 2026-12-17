"use client";

import type { ReactNode } from "react";
import Header from "@/components/layout/header";
import ZenBackground from "@/components/quantum/zen-background";
import { cn } from "@/lib/utils";

interface PageShellProps {
  children: ReactNode;
  withZenParticles?: boolean;
  mainClassName?: string;
}

export function PageShell({
  children,
  withZenParticles = false,
  mainClassName,
}: PageShellProps) {
  return (
    <div className="flex min-h-screen flex-col mesh-gradient overflow-x-hidden relative z-10">
      {withZenParticles && <ZenBackground />}
      <Header />
      <main className={cn("flex-1 flex flex-col pt-24 pb-12", mainClassName)}>
        {children}
      </main>
    </div>
  );
}
