"use client";

import { motion } from "framer-motion";
import { Trophy, Wallet, Zap } from "lucide-react";
import { AuroraBadge, GlassSurface } from "../atoms";
import { TelemetryCard } from "../molecules";
import { useQuantumStore } from "@/store/quantum-store";

export function CommandHeaderBar() {
  const { expenses, userProfile } = useQuantumStore();
  const totalSpend = expenses.reduce((sum, e) => sum + e.amount, 0);
  const xpIntoLevel = userProfile.xp % 100;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <GlassSurface className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 p-6 md:p-7">
        <div className="space-y-3">
          <AuroraBadge tone="cyan">
            <Zap className="h-3.5 w-3.5" /> 2027 Command Center
          </AuroraBadge>
          <h1 className="text-3xl md:text-4xl font-black font-outfit tracking-tight text-slate-900">
            Interactive <span className="text-gradient-cyan">Hub</span>
          </h1>
          <p className="text-sm md:text-base text-slate-600 max-w-xl">
            Unified 2027 lifestyle intelligence — track expenses, habits, goals, and AI forecasts from one clean workspace.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 min-w-0 lg:min-w-[440px]">
          <TelemetryCard
            label="Logged Spend"
            icon={<Wallet className="h-3.5 w-3.5 text-blue-600" />}
            value={`₹${totalSpend.toLocaleString()}`}
            subtext={`${expenses.length} entries`}
          />

          <TelemetryCard
            className="col-span-2"
            label={`LVL ${userProfile.level} · ${userProfile.tier}`}
            icon={<Trophy className="h-3.5 w-3.5 text-amber-500" />}
            value={`${xpIntoLevel}/100 XP`}
            valueClassName="text-base sm:text-lg text-blue-600"
            progressValue={xpIntoLevel}
            subtext={`Total ${userProfile.xp} XP earned`}
          />
        </div>
      </GlassSurface>
    </motion.div>
  );
}
