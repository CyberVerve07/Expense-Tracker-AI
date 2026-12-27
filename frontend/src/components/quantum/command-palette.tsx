"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  LayoutDashboard,
  Search,
  Sparkles,
  Wind,
  PlusCircle,
  ArrowRight,
  Command,
  LogIn,
  Newspaper,
} from "lucide-react";
import { useQuantumStore } from "@/store/quantum-store";
import calendarData from "@/lib/calendar-data.json";
import { useToast } from "@/hooks/use-toast";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const router = useRouter();
  const { toggleZenMode, zenMode, addExpense } = useQuantumStore();
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  const [quickMerchant, setQuickMerchant] = useState("");
  const [quickAmount, setQuickAmount] = useState("");
  const [quickCategory, setQuickCategory] = useState("Food & Dining");
  const [showQuickExpense, setShowQuickExpense] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  const matchingEvents = useMemo(() => {
    const q = query.trim().toLowerCase();
    const events2027 = calendarData.events.filter((e) => e.date.startsWith("2027"));
    if (!q) return events2027.slice(0, 4);
    return calendarData.events
      .filter(
        (e) =>
          e.name.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q) ||
          e.date.includes(q)
      )
      .slice(0, 5);
  }, [query]);

  const runAction = (fn: () => void) => {
    fn();
    onOpenChange(false);
    setQuery("");
    setShowQuickExpense(false);
  };

  const handleQuickExpenseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = parseFloat(quickAmount);
    if (!quickMerchant.trim() || isNaN(amountNum) || amountNum <= 0) return;

    addExpense({
      merchant: quickMerchant.trim(),
      amount: amountNum,
      currency: "₹",
      category: quickCategory,
      date: new Date().toISOString().split("T")[0],
    });
    toast({
      title: "Expense Logged (+10 XP)",
      description: `Added ₹${amountNum.toLocaleString()} at ${quickMerchant.trim()} (${quickCategory}).`,
    });
    setQuickMerchant("");
    setQuickAmount("");
    setShowQuickExpense(false);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg bg-white border border-slate-200 text-slate-900 rounded-2xl p-0 overflow-hidden shadow-2xl">
        <DialogHeader className="sr-only">
          <DialogTitle>2027 Command Palette</DialogTitle>
        </DialogHeader>

        <div className="flex items-center gap-3 px-4 py-3.5 pr-12 border-b border-slate-200 bg-slate-50/70">
          <Search className="h-4 w-4 text-blue-600 shrink-0" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 2027 events, jump to a view, or log an expense..."
            className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-sm text-slate-900 placeholder:text-slate-400 h-8 p-0"
            autoFocus
          />
        </div>

        <div className="p-4 space-y-5 max-h-[65vh] overflow-y-auto">
          {showQuickExpense ? (
            <form onSubmit={handleQuickExpenseSubmit} className="space-y-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-center justify-between">
                <span className="text-sm font-outfit font-bold text-blue-700 flex items-center gap-2">
                  <PlusCircle className="h-4 w-4" /> Quick Expense Log
                </span>
                <Button type="button" variant="ghost" size="sm" onClick={() => setShowQuickExpense(false)} className="h-7 text-xs text-slate-500">
                  Back
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Input
                  placeholder="Merchant (e.g. Swiggy, Uber)"
                  value={quickMerchant}
                  onChange={(e) => setQuickMerchant(e.target.value)}
                  className="bg-white border-slate-200 rounded-xl text-slate-900"
                  required
                />
                <Input
                  type="number"
                  min="1"
                  step="0.01"
                  placeholder="Amount (₹)"
                  value={quickAmount}
                  onChange={(e) => setQuickAmount(e.target.value)}
                  className="bg-white border-slate-200 rounded-xl text-slate-900"
                  required
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {["Food & Dining", "Transportation", "Shopping", "Utilities", "Entertainment"].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setQuickCategory(cat)}
                    className={`px-3 py-1 rounded-full text-xs border transition-colors ${
                      quickCategory === cat
                        ? "bg-blue-600 border-blue-600 text-white"
                        : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <Button type="submit" className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold">
                Save Expense &amp; Earn +10 XP
              </Button>
            </form>
          ) : (
            <>
              {/* Quick Actions */}
              <div className="space-y-1.5">
                <p className="px-2 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                  Quick Actions
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    onClick={() => setShowQuickExpense(true)}
                    className="flex items-center justify-between p-3 rounded-2xl bg-blue-50 hover:bg-blue-100/80 border border-blue-200 text-left transition-colors"
                  >
                    <span className="flex items-center gap-2.5 text-sm font-semibold text-blue-700">
                      <PlusCircle className="h-4 w-4" /> Log Expense
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
                  </button>

                  <button
                    onClick={() => runAction(() => toggleZenMode())}
                    className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-left transition-colors"
                  >
                    <span className="flex items-center gap-2.5 text-sm font-medium text-slate-800">
                      <Wind className="h-4 w-4 text-violet-600" /> {zenMode ? "Disable Zen Mode" : "Enable Zen Mode"}
                    </span>
                  </button>

                  <button
                    onClick={() => runAction(() => router.push("/"))}
                    className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-left transition-colors"
                  >
                    <span className="flex items-center gap-2.5 text-sm font-medium text-slate-800">
                      <Calendar className="h-4 w-4 text-emerald-600" /> 2027 Calendar
                    </span>
                  </button>

                  <button
                    onClick={() => runAction(() => router.push("/dashboard"))}
                    className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-left transition-colors"
                  >
                    <span className="flex items-center gap-2.5 text-sm font-medium text-slate-800">
                      <LayoutDashboard className="h-4 w-4 text-amber-600" /> Command Dashboard
                    </span>
                  </button>

                  <button
                    onClick={() => runAction(() => router.push("/newspaper"))}
                    className="sm:col-span-2 flex items-center justify-between p-3 rounded-2xl bg-indigo-50 hover:bg-indigo-100/70 border border-indigo-200 text-left transition-colors"
                  >
                    <span className="flex items-center gap-2.5 text-sm font-semibold text-indigo-700">
                      <Newspaper className="h-4 w-4" /> 2027 Developer Newspaper
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-indigo-600" />
                  </button>
                </div>
              </div>

              {/* 2027 Calendar Events */}
              <div className="space-y-1.5">
                <p className="px-2 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 flex items-center gap-1.5">
                  <Sparkles className="h-3 w-3 text-blue-600" /> Calendar Events
                </p>
                <div className="space-y-1">
                  {matchingEvents.length === 0 ? (
                    <p className="px-3 py-4 text-xs text-slate-400 text-center">No matching events found.</p>
                  ) : (
                    matchingEvents.map((ev) => (
                      <button
                        key={`${ev.date}-${ev.name}`}
                        onClick={() => runAction(() => router.push("/"))}
                        className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 transition-colors text-left"
                      >
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{ev.name}</p>
                          <p className="text-xs text-slate-500">{ev.date}</p>
                        </div>
                        <Badge variant="outline" className="text-[10px] border-slate-200 text-slate-600 bg-white">
                          {ev.category}
                        </Badge>
                      </button>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-[11px] text-slate-500">
          <span className="flex items-center gap-2">
            <span className="flex items-center gap-1"><Command className="h-3 w-3 text-blue-600" /> K</span>
            <span>·</span>
            <span>ESC to close</span>
          </span>
          <button
            onClick={() => runAction(() => router.push("/login"))}
            className="flex items-center gap-1 text-slate-700 hover:text-blue-600 transition-colors font-medium"
          >
            <LogIn className="h-3 w-3" /> Cloud Sync
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
