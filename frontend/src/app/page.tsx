"use client";

import Header from '@/components/layout/header';
import CalendarView from '@/components/calendar-view';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, TrendingUp, ShieldCheck, Zap, CalendarDays, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useQuantumStore } from '@/store/quantum-store';

export default function Home() {
  const { expenses, userProfile } = useQuantumStore();
  const totalLogged = expenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="flex min-h-screen flex-col bg-background mesh-gradient overflow-x-hidden">
      <Header />
      
      <main className="flex-1 flex flex-col pt-24">
        {/* Hero Section */}
        <section className="container px-4 py-12 md:py-20 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full -z-10 bg-primary/5 blur-[120px] rounded-full" />
          
          <div className="flex flex-col items-center text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 text-cyan-300 text-xs font-semibold uppercase tracking-wider"
            >
              <Zap className="h-3.5 w-3.5 fill-current" />
              2027 Quantum Edition · AI Life OS
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="max-w-3xl text-4xl sm:text-5xl md:text-6xl font-outfit font-black tracking-tight leading-[1.08]"
            >
              Master your <span className="text-gradient-cyan">2027</span> time &amp; money.
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="max-w-xl text-base md:text-lg text-slate-300 leading-relaxed"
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
                <Button size="lg" className="rounded-full px-8 h-14 text-base gap-2 neon-glow-cyan">
                  Open Command Hub <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a href="#calendar-2027">
                <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-base gap-2 border-white/15 bg-white/5 hover:bg-white/10">
                  <CalendarDays className="h-4 w-4 text-cyan-400" /> Explore 2027 Calendar
                </Button>
              </a>
            </motion.div>

            {/* Live 2027 Telemetry Strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.5 }}
              className="grid grid-cols-3 gap-3 sm:gap-6 max-w-2xl w-full pt-4"
            >
              <div className="rounded-2xl glass-card px-4 py-3 text-center border-white/10">
                <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Logged Spend</p>
                <p className="text-lg sm:text-xl font-outfit font-black text-cyan-300">₹{totalLogged.toLocaleString()}</p>
              </div>
              <div className="rounded-2xl glass-card px-4 py-3 text-center border-white/10">
                <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Quantum Rank</p>
                <p className="text-lg sm:text-xl font-outfit font-black text-purple-300">LVL {userProfile.level}</p>
              </div>
              <div className="rounded-2xl glass-card px-4 py-3 text-center border-white/10">
                <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Active Cycle</p>
                <p className="text-lg sm:text-xl font-outfit font-black text-emerald-300">2027 OS</p>
              </div>
            </motion.div>
          </div>

          {/* Feature Bento Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, type: 'spring', damping: 20 }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14"
          >
            <FeatureCard 
              icon={<TrendingUp className="h-6 w-6 text-cyan-400" />}
              title="Expense Flows"
              description="Log expenses in seconds or scan receipts with AI to optimize your monthly cashflow."
            />
            <FeatureCard 
              icon={<Sparkles className="h-6 w-6 text-purple-400" />}
              title="Diary Intelligence"
              description="Turn daily thoughts into actionable mood insights and productivity patterns."
            />
            <FeatureCard 
              icon={<ShieldCheck className="h-6 w-6 text-pink-400" />}
              title="Wellness Score"
              description="Integrated wellness checkpoints mapped directly into your 2027 holiday calendar."
            />
            <FeatureCard 
              icon={<Compass className="h-6 w-6 text-emerald-400" />}
              title="2027 AI Forecast"
              description="Simulate your 2027 savings velocity, burn rate, and year-end wealth milestones."
            />
          </motion.div>
        </section>

        {/* Calendar Section */}
        <section id="calendar-2027" className="container px-4 py-8 md:py-14">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-3xl glass-card p-3 md:p-6"
          >
            <CalendarView />
          </motion.div>
        </section>
      </main>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-6 rounded-2xl glass-card group hover:border-cyan-400/30 transition-all duration-300">
      <div className="mb-4 p-2.5 w-fit rounded-xl bg-white/[0.07] border border-white/10 group-hover:scale-105 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-lg font-outfit font-bold text-white mb-2">{title}</h3>
      <p className="text-sm text-slate-300 leading-relaxed">{description}</p>
    </div>
  );
}
