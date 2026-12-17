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
import { Sparkles, BarChart3, PieChart, Activity, RefreshCw, ScanLine, Compass } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import ReceiptScanner from './quantum/receipt-scanner';
import SubscriptionMatrix from './quantum/subscription-matrix';
import QuantumHologram from './quantum/quantum-hologram';
import QuickExpenseLedger from './quantum/quick-expense-ledger';
import AiForecast2027 from './quantum/ai-forecast-2027';
import { CommandHeaderBar, GlassSurface, SectionHeading } from '@/components/atomic';

export default function Dashboard() {
    const [activeTab, setActiveTab] = useState('forecast');
    
    return (
        <div className="w-full max-w-7xl mx-auto space-y-8 pb-20">
            <CommandHeaderBar />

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
            >
                <GlassSurface className="p-5 md:p-7">
                    <HeroSection />
                </GlassSurface>
            </motion.div>

            {/* AI Analysis Tabbed Area */}
            <section className="space-y-8">
                <SectionHeading
                    title="2027 AI Analysis Suite"
                    icon={<Sparkles className="h-6 w-6 text-cyan-400" />}
                />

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
