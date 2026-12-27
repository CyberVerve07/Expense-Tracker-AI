"use client";

import { useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { useQuantumStore } from "@/store/quantum-store";
import { Compass, Sparkles, TrendingUp, ShieldCheck } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const MONTHS_2027 = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export default function AiForecast2027() {
  const expenses = useQuantumStore((state) => state.expenses);
  const [monthlyIncome, setMonthlyIncome] = useState(85000);
  const [savingsRate, setSavingsRate] = useState(30);
  const [fixedCosts, setFixedCosts] = useState(32000);

  const loggedSpend = useMemo(
    () => expenses.reduce((sum, e) => sum + e.amount, 0),
    [expenses]
  );

  const projectionData = useMemo(() => {
    const monthlySavings = Math.round((monthlyIncome * savingsRate) / 100);
    const discretionary = Math.max(0, monthlyIncome - fixedCosts - monthlySavings);

    return MONTHS_2027.map((month, idx) => ({
      month: `${month} '27`,
      cumulativeSavings: monthlySavings * (idx + 1),
      projectedSpend: fixedCosts + discretionary,
    }));
  }, [monthlyIncome, savingsRate, fixedCosts]);

  const yearEndSavings = projectionData[projectionData.length - 1]?.cumulativeSavings ?? 0;
  const monthlySavingsValue = Math.round((monthlyIncome * savingsRate) / 100);
  const freeCashflow = Math.max(0, monthlyIncome - fixedCosts - monthlySavingsValue);

  const healthTier =
    savingsRate >= 35 ? "Hyper-Growth" : savingsRate >= 20 ? "Balanced" : "Tight Buffer";

  return (
    <div className="grid lg:grid-cols-12 gap-6">
      {/* Controls Panel */}
      <Card className="lg:col-span-5 glass-card border-slate-200">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="font-outfit text-xl flex items-center gap-2 text-slate-900">
              <Compass className="h-5 w-5 text-emerald-600" />
              2027 Wealth Simulator
            </CardTitle>
            <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200">
              {healthTier}
            </Badge>
          </div>
          <CardDescription className="text-slate-500">
            Tune your 2027 parameters to forecast year-end net savings.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">Monthly Income</span>
              <span className="font-outfit font-bold text-blue-600">₹{monthlyIncome.toLocaleString()}</span>
            </div>
            <Slider
              value={[monthlyIncome]}
              min={20000}
              max={300000}
              step={5000}
              onValueChange={([v]) => setMonthlyIncome(v)}
            />
          </div>

          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">Target Savings Rate</span>
              <span className="font-outfit font-bold text-emerald-600">{savingsRate}%</span>
            </div>
            <Slider
              value={[savingsRate]}
              min={5}
              max={65}
              step={1}
              onValueChange={([v]) => setSavingsRate(v)}
            />
          </div>

          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">Fixed Essentials (Rent, Bills)</span>
              <span className="font-outfit font-bold text-violet-600">₹{fixedCosts.toLocaleString()}</span>
            </div>
            <Slider
              value={[fixedCosts]}
              min={5000}
              max={150000}
              step={2000}
              onValueChange={([v]) => setFixedCosts(v)}
            />
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">2027 Year-End</p>
              <p className="text-2xl font-outfit font-black text-emerald-600 mt-1">
                ₹{yearEndSavings.toLocaleString()}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Monthly Flex</p>
              <p className="text-2xl font-outfit font-black text-blue-600 mt-1">
                ₹{freeCashflow.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
            <Sparkles className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
            <p className="text-xs text-emerald-900 leading-relaxed">
              {loggedSpend > 0
                ? `You have logged ₹${loggedSpend.toLocaleString()} so far. Keeping discretionary spend under ₹${freeCashflow.toLocaleString()}/mo keeps your ₹${yearEndSavings.toLocaleString()} 2027 target on track.`
                : `At ${savingsRate}% savings velocity, you will accumulate ₹${monthlySavingsValue.toLocaleString()}/mo toward your 2027 ambitions.`}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Chart Panel */}
      <Card className="lg:col-span-7 glass-card border-slate-200">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="font-outfit text-xl flex items-center gap-2 text-slate-900">
                <TrendingUp className="h-5 w-5 text-blue-600" />
                2027 Cumulative Savings Trajectory
              </CardTitle>
              <CardDescription className="text-slate-500">
                Month-by-month wealth accumulation vs monthly spend ceiling
              </CardDescription>
            </div>
            <ShieldCheck className="h-5 w-5 text-slate-400" />
          </div>
        </CardHeader>
        <CardContent className="h-[340px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={projectionData} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="savingsGrad2027" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="spendGrad2027" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} tickFormatter={(v) => `₹${Math.round(v / 1000)}k`} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "12px",
                  color: "#0f172a",
                  boxShadow: "0 10px 25px -5px rgba(15,23,42,0.1)",
                }}
              />
              <Area
                type="monotone"
                dataKey="cumulativeSavings"
                name="Cumulative Savings"
                stroke="#10b981"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#savingsGrad2027)"
              />
              <Area
                type="monotone"
                dataKey="projectedSpend"
                name="Monthly Spend Cap"
                stroke="#2563eb"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#spendGrad2027)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
