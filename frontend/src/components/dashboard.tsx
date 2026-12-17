"use client";

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import DiaryAnalysis from './diary-analysis';
import ExpenseAnalysis from './expense-analysis';
import WellnessInsights from './wellness-insights';
import HeroSection from './hero-section';
import GoalTracker from './goal-tracker';
import HabitTracker from './habit-tracker';
import BudgetAlerts from './budget-alerts';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, BarChart3, PieChart, Activity, RefreshCw, ScanLine, Compass, Wallet, Zap, Trophy } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import ReceiptScanner from './quantum/receipt-scanner';
import SubscriptionMatrix from './quantum/subscription-matrix';
import QuantumHologram from './quantum/quantum-hologram';
import QuickExpenseLedger from './quantum/quick-expense-ledger';
import AiForecast2027 from './quantum/ai-forecast-2027';
import { useQuantumStore } from '@/store/quantum-store';
import { Progress } from '@/components/ui/progress';

export default function Dashboard() {
    const [activeTab, setActiveTab] = useState('forecast');
    const { expenses, userProfile } = useQuantumStore();

    const totalSpend = expenses.reduce((sum, e) => sum + e.amount, 0);
    const xpIntoLevel = userProfile.xp % 100;
    
    return (
        <div className="w-full max-w-7xl mx-auto space-y-8 pb-20">
            {/* 2027 Command Header + Telemetry Strip */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 p-6 md:p-7 rounded-3xl glass-card border-white/10"
            >
                <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-300 text-xs font-bold uppercase tracking-wider">
                        <Zap className="h-3.5 w-3.5" /> 2027 Command Center
                    </div>
                    <h1 className="text-3xl md:text-4xl font-black font-outfit tracking-tight text-gradient-cyan">
                        Interactive Hub
                    </h1>
                    <p className="text-sm md:text-base text-slate-300 max-w-xl">
                        Unified 2027 lifestyle intelligence — track expenses, habits, goals, and AI forecasts from one bento workspace.
                    </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 min-w-0 lg:min-w-[440px]">
                    <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
                        <div className="flex items-center gap-2 text-white/40 text-[10px] font-black uppercase tracking-widest">
                            <Wallet className="h-3.5 w-3.5 text-cyan-400" /> Logged Spend
                        </div>
                        <p className="text-2xl font-outfit font-black text-white mt-1">₹{totalSpend.toLocaleString()}</p>
                        <p className="text-[11px] text-white/40">{expenses.length} entries</p>
                    </div>

                    <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 col-span-2 sm:col-span-2">
                        <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-white/40">
                            <span className="flex items-center gap-1.5">
                                <Trophy className="h-3.5 w-3.5 text-amber-400" /> LVL {userProfile.level} · {userProfile.tier}
                            </span>
                            <span className="text-cyan-300">{xpIntoLevel}/100 XP</span>
                        </div>
                        <Progress value={xpIntoLevel} className="h-2 mt-3 bg-white/10" />
                        <p className="text-[11px] text-white/40 mt-2">Total {userProfile.xp} XP earned</p>
                    </div>
                </div>
            </motion.div>

            {/* Bento Grid: Quick Ledger + Trackers */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                    className="lg:col-span-7"
                >
                    <QuickExpenseLedger />
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                    className="lg:col-span-5"
                >
                    <BudgetAlerts />
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="lg:col-span-6"
                >
                    <GoalTracker />
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                    className="lg:col-span-6"
                >
                    <HabitTracker />
                </motion.div>
            </div>

            {/* Main Visualizer */}
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="rounded-3xl glass-card p-5 md:p-7"
            >
                <HeroSection />
            </motion.div>

            {/* AI Analysis Tabbed Area */}
            <section className="space-y-8">
                <div className="flex flex-col items-center gap-3">
                    <h2 className="text-3xl font-bold font-outfit flex items-center gap-3">
                        <Sparkles className="h-6 w-6 text-cyan-400" />
                        2027 AI Analysis Suite
                    </h2>
                    <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full" />
                </div>

                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                    <TabsList className="grid w-full max-w-3xl mx-auto grid-cols-5 h-13 glass-card p-1 rounded-full overflow-hidden mb-8">
                        <TabsTrigger 
                            value="forecast" 
                            className="rounded-full h-full data-[state=active]:bg-emerald-500 data-[state=active]:text-black data-[state=active]:shadow-lg transition-all duration-300 gap-2 font-medium"
                        >
                            <Compass className="h-4 w-4" />
                            <span className="hidden sm:inline">2027 Forecast</span>
                        </TabsTrigger>
                        <TabsTrigger 
                            value="diary" 
                            className="rounded-full h-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg transition-all duration-300 gap-2 font-medium"
                        >
                            <BarChart3 className="h-4 w-4" />
                            <span className="hidden sm:inline">Diary</span>
                        </TabsTrigger>
                        <TabsTrigger 
                            value="expense" 
                            className="rounded-full h-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg transition-all duration-300 gap-2 font-medium"
                        >
                            <PieChart className="h-4 w-4" />
                            <span className="hidden sm:inline">Expense</span>
                        </TabsTrigger>
                        <TabsTrigger 
                            value="wellness" 
                            className="rounded-full h-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg transition-all duration-300 gap-2 font-medium"
                        >
                            <Activity className="h-4 w-4" />
                            <span className="hidden sm:inline">Wellness</span>
                        </TabsTrigger>
                        <TabsTrigger 
                            value="quantum" 
                            className="rounded-full h-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg transition-all duration-300 gap-2 font-medium bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-purple-500"
                        >
                            <Sparkles className="h-4 w-4" />
                            <span className="hidden sm:inline">Quantum Lab</span>
                        </TabsTrigger>
                    </TabsList>
                    
                    <div className="relative">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.4 }}
                            >
                                <TabsContent value="forecast" className="mt-0 ring-offset-background focus-visible:outline-none">
                                    <AiForecast2027 />
                                </TabsContent>
                                <TabsContent value="diary" className="mt-0 ring-offset-background focus-visible:outline-none">
                                    <DiaryAnalysis />
                                </TabsContent>
                                <TabsContent value="expense" className="mt-0 ring-offset-background focus-visible:outline-none">
                                    <ExpenseAnalysis />
                                </TabsContent>
                                <TabsContent value="wellness" className="mt-0 ring-offset-background focus-visible:outline-none">
                                    <WellnessInsights />
                                </TabsContent>
                                <TabsContent value="quantum" className="mt-0 ring-offset-background focus-visible:outline-none">
                                    <div className="grid md:grid-cols-2 gap-8">
                                      <div className="space-y-8">
                                         <Card className="glass-card overflow-hidden border-cyan-500/20 shadow-[0_0_40px_rgba(34,211,238,0.1)]">
                                            <CardHeader>
                                               <CardTitle className="font-outfit flex items-center gap-2">
                                                  <ScanLine className="h-5 w-5 text-cyan-400" /> Auto-Vision Logging
                                               </CardTitle>
                                            </CardHeader>
                                            <CardContent>
                                               <ReceiptScanner />
                                            </CardContent>
                                         </Card>
                                      </div>

                                      <div className="space-y-8">
                                         <Card className="glass-card overflow-hidden relative">
                                            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-cyan-500/5 z-0" />
                                            <CardHeader className="relative z-10">
                                               <CardTitle className="font-outfit flex items-center gap-2">
                                                  <RefreshCw className="h-5 w-5" /> Subscription Orbit
                                               </CardTitle>
                                            </CardHeader>
                                            <CardContent className="relative z-10">
                                               <SubscriptionMatrix />
                                            </CardContent>
                                         </Card>
                                      </div>

                                      <div className="md:col-span-2">
                                         <Card className="glass-card overflow-hidden bg-black/50 border-white/5 shadow-2xl">
                                            <CardHeader>
                                               <CardTitle className="font-outfit flex items-center gap-2">
                                                  <Sparkles className="h-5 w-5 text-purple-400" /> Holographic Spend Map
                                               </CardTitle>
                                            </CardHeader>
                                            <CardContent className="h-[400px]">
                                               <QuantumHologram />
                                            </CardContent>
                                         </Card>
                                      </div>
                                   </div>
                                </TabsContent>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </Tabs>
            </section>
        </div>
    );
}
