"use client";

import CalendarView from '@/components/calendar-view';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, TrendingUp, ShieldCheck, Zap, CalendarDays, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useQuantumStore } from '@/store/quantum-store';
import {
  AuroraBadge,
  FeatureTile,
  GlassSurface,
  PageShell,
  TelemetryCard,
} from '@/components/atomic';

export default function Home() {
  const { expenses, userProfile } = useQuantumStore();
  const totalLogged = expenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <PageShell>
      {/* Hero Section */}
      <section className="container px-4 py-12 md:py-16 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full -z-10 bg-primary/5 blur-[120px] rounded-full" />

        <div className="flex flex-col items-center text-center space-y-7">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <AuroraBadge tone="cyan" className="px-4 py-1.5">
              <Zap className="h-3.5 w-3.5 fill-current" />
              2027 Quantum Edition · AI Life OS
            </AuroraBadge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="max-w-3xl text-4xl sm:text-5xl md:text-6xl font-outfit font-black tracking-tight leading-[1.08] text-slate-900"
          >
            Master your <span className="text-gradient-cyan">2027</span> time &amp; money.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="max-w-xl text-base md:text-lg text-slate-600 leading-relaxed"
          >
            The AI-driven planner that unifies your expenses, daily diary, 2027 forecasts, and wellness into a single interactive command center.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <Link href="/dashboard">
              <Button size="lg" className="rounded-full px-8 h-12 text-base gap-2 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/25">
                Open Command Hub <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <a href="#calendar-2027">
              <Button size="lg" variant="outline" className="rounded-full px-8 h-12 text-base gap-2 border-slate-200 bg-white hover:bg-slate-50 text-slate-800 shadow-sm">
                <CalendarDays className="h-4 w-4 text-blue-600" /> Explore 2027 Calendar
              </Button>
            </a>
          </motion.div>

          {/* Live 2027 Telemetry Strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.5 }}
            className="grid grid-cols-3 gap-3 sm:gap-5 max-w-2xl w-full pt-2"
          >
            <TelemetryCard label="Logged Spend" value={`₹${totalLogged.toLocaleString()}`} valueClassName="text-blue-600" className="text-center" />
            <TelemetryCard label="Quantum Rank" value={`LVL ${userProfile.level}`} valueClassName="text-violet-600" className="text-center" />
            <TelemetryCard label="Active Cycle" value="2027 OS" valueClassName="text-emerald-600" className="text-center" />
          </motion.div>
        </div>

        {/* Feature Bento Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, type: 'spring', damping: 20 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14"
        >
          <FeatureTile
            tone="cyan"
            icon={<TrendingUp className="h-5 w-5" />}
            title="Expense Flows"
            description="Log expenses in seconds or scan receipts with AI to optimize your monthly cashflow."
          />
          <FeatureTile
            tone="indigo"
            icon={<Sparkles className="h-5 w-5" />}
            title="Diary Intelligence"
            description="Turn daily thoughts into actionable mood insights and productivity patterns."
          />
          <FeatureTile
            tone="rose"
            icon={<ShieldCheck className="h-5 w-5" />}
            title="Wellness Score"
            description="Integrated wellness checkpoints mapped directly into your 2027 holiday calendar."
          />
          <FeatureTile
            tone="emerald"
            icon={<Compass className="h-5 w-5" />}
            title="2027 AI Forecast"
            description="Simulate your 2027 savings velocity, burn rate, and year-end wealth milestones."
          />
        </motion.div>
      </section>

      {/* Calendar Section */}
      <section id="calendar-2027" className="container px-4 py-8 md:py-12">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <GlassSurface className="p-3 md:p-6">
            <CalendarView />
          </GlassSurface>
        </motion.div>
      </section>
    </PageShell>
  );
}
