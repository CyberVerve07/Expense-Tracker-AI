"use client";

import Dashboard from '@/components/dashboard';
import { Suspense } from 'react';
import { Loader2 } from 'lucide-react';
import { PageShell } from '@/components/atomic';

function DashboardFallback() {
  return (
    <div className="flex-1 container py-8 flex flex-col items-center justify-center text-center">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
      <p className="mt-4 text-muted-foreground font-semibold">Loading Dashboard...</p>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <PageShell withZenParticles mainClassName="container px-4">
      <Suspense fallback={<DashboardFallback />}>
        <Dashboard />
      </Suspense>
    </PageShell>
  );
}
