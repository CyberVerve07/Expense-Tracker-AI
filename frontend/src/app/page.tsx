"use client";

import CalendarView from '@/components/calendar-view';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarDays, CheckCircle2, Lock, ShieldCheck, Sunrise, Sun, Moon } from 'lucide-react';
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
      <section className="container max-w-5xl px-4 py-10 md:py-16">
        <div className="flex flex-col items-center text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <AuroraBadge tone="cyan" className="px-3.5 py-1 normal-case tracking-normal font-semibold">
              2027 Edition · Expense &amp; Day Planner
            </AuroraBadge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.5 }}
            className="max-w-3xl text-4xl sm:text-5xl md:text-6xl font-outfit font-bold tracking-[-0.03em] leading-[1.08] text-slate-900"
          >
            Clarity for your <span className="text-blue-600">time and money.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.16, duration: 0.5 }}
            className="max-w-xl text-base md:text-lg text-slate-500 leading-relaxed"
          >
            Log daily expenses, plan every hour of your day, and project your 2027 savings in one calm, structured workspace.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-3 pt-1"
          >
            <Link href="/dashboard">
              <Button size="lg" className="rounded-full px-7 h-11 text-sm font-semibold gap-2 bg-blue-600 hover:bg-blue-700 text-white shadow-sm">
                Open Workspace <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <a href="#calendar-2027">
              <Button size="lg" variant="outline" className="rounded-full px-7 h-11 text-sm font-semibold gap-2 border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-xs">
                <CalendarDays className="h-4 w-4 text-blue-600" /> 2027 Calendar
              </Button>
            </a>
          </motion.div>

          {/* Telemetry Strip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.4 }}
            className="grid grid-cols-3 gap-3 sm:gap-4 max-w-xl w-full pt-3"
          >
            <TelemetryCard label="Logged Spend" value={`₹${totalLogged.toLocaleString()}`} className="text-center" />
            <TelemetryCard label="Level" value={`LVL ${userProfile.level}`} valueClassName="text-blue-600" className="text-center" />
            <TelemetryCard label="Planning Year" value="2027" valueClassName="text-emerald-600" className="text-center" />
          </motion.div>
        </div>

        {/* 2x2 Bento Showcase with Realistic Micro-Previews */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="grid md:grid-cols-2 gap-6 mt-14"
        >
          <FeatureTile
            title="Track expenses without friction"
            description="Capture merchants, categories, and dates in seconds. Every entry updates your budgets and calendar totals automatically."
            preview={
              <div className="space-y-2.5">
                <div className="flex items-center justify-between rounded-xl bg-white border border-slate-200/80 px-3.5 py-2.5 shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <span className="h-7 w-7 rounded-lg bg-blue-50 text-blue-600 text-xs font-bold flex items-center justify-center">SW</span>
                    <div className="text-left">
                      <p className="text-xs font-semibold text-slate-900">Swiggy Order</p>
                      <p className="text-[11px] text-slate-400">Food &amp; Dining</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold tabular-nums text-slate-900">-₹420</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-white border border-slate-200/80 px-3.5 py-2.5 shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <span className="h-7 w-7 rounded-lg bg-emerald-50 text-emerald-600 text-xs font-bold flex items-center justify-center">MC</span>
                    <div className="text-left">
                      <p className="text-xs font-semibold text-slate-900">Metro Card Top-up</p>
                      <p className="text-[11px] text-slate-400">Transportation</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold tabular-nums text-slate-900">-₹200</span>
                </div>
              </div>
            }
          />

          <FeatureTile
            title="Simulate your 2027 savings"
            description="Adjust monthly income, fixed bills, and savings targets to preview your year-end cashflow trajectory in real time."
            preview={
              <div className="rounded-xl bg-white border border-slate-200/80 p-3.5 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500">Projected 2027 Net</span>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">+30% Savings</span>
                </div>
                <div className="flex items-end gap-2 h-16 pt-1">
                  {[35, 48, 62, 76, 92, 100].map((h, i) => (
                    <div key={i} className="flex-1 rounded-t-md bg-blue-600/85" style={{ height: `${h}%`, opacity: 0.45 + i * 0.1 }} />
                  ))}
                </div>
              </div>
            }
          />

          <FeatureTile
            title="Plan your whole day in one view"
            description="Click any date on the 2027 calendar to structure Morning, Afternoon, and Evening blocks alongside your daily budget."
            preview={
              <div className="rounded-xl bg-white border border-slate-200/80 p-3.5 shadow-xs space-y-2 text-left">
                <div className="flex items-center gap-2 text-xs text-slate-700">
                  <Sunrise className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                  <span className="font-medium">Morning:</span>
                  <span className="text-slate-500 truncate">Deep work &amp; workout</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-700">
                  <Sun className="h-3.5 w-3.5 text-blue-500 shrink-0" />
                  <span className="font-medium">Afternoon:</span>
                  <span className="text-slate-500 truncate">Design review &amp; lunch</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-700">
                  <Moon className="h-3.5 w-3.5 text-violet-500 shrink-0" />
                  <span className="font-medium">Evening:</span>
                  <span className="text-slate-500 truncate">Expense wrap &amp; reading</span>
                </div>
              </div>
            }
          />

          <FeatureTile
            title="Spring Boot JWT &amp; OAuth2"
            description="Backed by a dedicated Java Spring Boot auth service with stateless JWT sessions and Google &amp; GitHub OAuth2 sign-in."
            preview={
              <div className="rounded-xl bg-white border border-slate-200/80 p-3.5 shadow-xs space-y-2.5 text-left">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" /> Session Verified
                  </span>
                  <span className="text-[10px] font-semibold text-slate-400">HS256 JWT</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Google &amp; GitHub OAuth2 active</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Lock className="h-3.5 w-3.5 text-blue-600" />
                  <span>Stateless Spring Security filter</span>
                </div>
              </div>
            }
          />
        </motion.div>
      </section>

      {/* Calendar Section */}
      <section id="calendar-2027" className="container max-w-6xl px-4 py-8 md:py-12">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <GlassSurface className="p-4 md:p-6">
            <CalendarView />
          </GlassSurface>
        </motion.div>
      </section>
    </PageShell>
  );
}
