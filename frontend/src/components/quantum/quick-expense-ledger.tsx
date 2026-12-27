"use client";

import { useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useQuantumStore } from "@/store/quantum-store";
import { useToast } from "@/hooks/use-toast";
import { Plus, Receipt, Search, Trash2, Wallet } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const CATEGORIES = [
  "Food & Dining",
  "Transportation",
  "Shopping",
  "Utilities",
  "Entertainment",
  "Healthcare",
  "Other",
];

export default function QuickExpenseLedger() {
  const { expenses, addExpense, deleteExpense } = useQuantumStore();
  const { toast } = useToast();

  const [merchant, setMerchant] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food & Dining");
  const [date, setDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [search, setSearch] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount);
    if (!merchant.trim() || isNaN(numericAmount) || numericAmount <= 0) return;

    addExpense({
      merchant: merchant.trim(),
      amount: numericAmount,
      currency: "₹",
      category,
      date,
    });

    toast({
      title: "Expense Recorded (+10 XP)",
      description: `Logged ₹${numericAmount.toLocaleString()} at ${merchant.trim()}.`,
    });

    setMerchant("");
    setAmount("");
  };

  const filteredExpenses = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...expenses]
      .reverse()
      .filter(
        (exp) =>
          !q ||
          exp.merchant.toLowerCase().includes(q) ||
          exp.category.toLowerCase().includes(q) ||
          exp.date.includes(q)
      );
  }, [expenses, search]);

  const totalAmount = useMemo(
    () => expenses.reduce((sum, exp) => sum + exp.amount, 0),
    [expenses]
  );

  return (
    <Card className="glass-card border-slate-200 overflow-hidden">
      <CardHeader className="pb-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2 font-outfit text-xl text-slate-900">
              <span className="p-1.5 rounded-lg bg-blue-50 text-blue-600 border border-blue-200">
                <Receipt className="h-5 w-5" />
              </span>
              2027 Quick Ledger
            </CardTitle>
            <CardDescription className="text-slate-500">
              Instant expense capture synced to your Quantum XP &amp; Hologram
            </CardDescription>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-blue-50 border border-blue-200">
            <Wallet className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-outfit font-bold text-blue-700">
              ₹{totalAmount.toLocaleString()}
            </span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Quick Add Form */}
        <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <Input
            placeholder="Merchant or item..."
            value={merchant}
            onChange={(e) => setMerchant(e.target.value)}
            className="sm:col-span-4 bg-slate-50 border-slate-200 rounded-xl text-slate-900"
            required
          />
          <Input
            type="number"
            min="1"
            step="0.01"
            placeholder="Amount (₹)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="sm:col-span-3 bg-slate-50 border-slate-200 rounded-xl text-slate-900"
            required
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="sm:col-span-3 h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <Input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="sm:col-span-2 bg-slate-50 border-slate-200 rounded-xl text-xs text-slate-900"
          />
          <div className="sm:col-span-12 flex justify-end">
            <Button type="submit" className="rounded-full px-6 gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-sm">
              <Plus className="h-4 w-4" /> Log Expense (+10 XP)
            </Button>
          </div>
        </form>

        {/* Search & Recent Entries */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <Input
              placeholder="Filter ledger by merchant, category, or date..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-white border-slate-200 rounded-2xl text-sm text-slate-900"
            />
          </div>

          <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
            {filteredExpenses.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-sm">
                No expenses logged yet. Add your first 2027 entry above!
              </div>
            ) : (
              <AnimatePresence initial={false}>
                {filteredExpenses.slice(0, 12).map((exp) => (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-slate-200/80 hover:border-blue-300 transition-colors shadow-xs"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-9 w-9 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700 font-bold text-xs shrink-0">
                        {exp.merchant.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-sm text-slate-900 truncate">{exp.merchant}</p>
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <span>{exp.date}</span>
                          <span>·</span>
                          <Badge variant="outline" className="text-[10px] py-0 border-slate-200 text-slate-600 bg-slate-50">
                            {exp.category}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-outfit font-bold text-sm text-slate-900">
                        {exp.currency}{exp.amount.toLocaleString()}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteExpense(exp.id)}
                        className="h-8 w-8 rounded-full text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
