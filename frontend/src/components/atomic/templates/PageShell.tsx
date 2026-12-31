"use client";

import type { ReactNode } from "react";
import Header from "@/components/layout/header";
import { cn } from "@/lib/utils";

interface PageShellProps {
  children: ReactNode;
  mainClassName?: string;
}

export function PageShell({
  children,
  mainClassName,
}: PageShellProps) {
  return (
    <div className="flex min-h-screen flex-col mesh-gradient text-slate-900 overflow-x-hidden relative z-10">
      <Header />
      <main className={cn("flex-1 flex flex-col pt-24 pb-16", mainClassName)}>
        {children}
      </main>
    </div>
  );
}
