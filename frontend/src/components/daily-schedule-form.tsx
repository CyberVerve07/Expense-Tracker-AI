"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { DialogFooter, DialogClose } from "./ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";
import {
  DollarSign,
  BookOpen,
  ListTodo,
  Briefcase,
  GraduationCap,
  Sparkles,
  Save,
  CheckCircle2,
  Sunrise,
  Sun,
  Moon,
} from "lucide-react";

interface DailyScheduleFormProps {
  date: Date;
  onClose: () => void;
}

function formatDateToId(date: Date): string {
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function DailyScheduleForm({ date, onClose }: DailyScheduleFormProps) {
  const { toast } = useToast();
  const dateId = formatDateToId(date);

  const [morningPlan, setMorningPlan] = useState("");
  const [afternoonPlan, setAfternoonPlan] = useState("");
  const [eveningPlan, setEveningPlan] = useState("");
  const [tasks, setTasks] = useState("");
  const [budget, setBudget] = useState("");
  const [importantWork, setImportantWork] = useState("");
  const [studyHours, setStudyHours] = useState("");
  const [workingHours, setWorkingHours] = useState("");
  const [diaryNote, setDiaryNote] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const existing = localStorage.getItem(`schedule_${dateId}`);
    if (existing) {
      try {
        const data = JSON.parse(existing);
        setMorningPlan(data.morningPlan || "");
        setAfternoonPlan(data.afternoonPlan || "");
        setEveningPlan(data.eveningPlan || "");
        setTasks(data.tasks || "");
        setBudget(data.budget !== undefined ? String(data.budget) : "");
        setImportantWork(data.importantWork || "");
        setStudyHours(data.studyHours !== undefined ? String(data.studyHours) : "");
        setWorkingHours(data.workingHours !== undefined ? String(data.workingHours) : "");
        setDiaryNote(data.diaryNote || "");
      } catch (e) {
        console.error("Failed to parse saved schedule", e);
      }
    } else {
      setMorningPlan("");
      setAfternoonPlan("");
      setEveningPlan("");
      setTasks("");
      setBudget("");
      setImportantWork("");
      setStudyHours("");
      setWorkingHours("");
      setDiaryNote("");
    }
    setSaved(false);
  }, [dateId]);

  const handleSave = () => {
    const data = {
      morningPlan,
      afternoonPlan,
      eveningPlan,
      tasks,
      budget: budget !== "" ? Number(budget) : undefined,
      importantWork,
      studyHours: studyHours !== "" ? Number(studyHours) : undefined,
      workingHours: workingHours !== "" ? Number(workingHours) : undefined,
      diaryNote,
    };
    localStorage.setItem(`schedule_${dateId}`, JSON.stringify(data));
    setSaved(true);
    toast({
      title: "Day Plan Saved!",
      description: `Schedule & diary saved for ${date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })}.`,
    });
    setTimeout(() => onClose(), 550);
  };

  return (
    <div className="space-y-6">
      {/* Whole-Day Time Blocks */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-widest text-cyan-300">
          Whole-Day Time Blocks
        </h3>
        <div className="grid sm:grid-cols-3 gap-3">
          <div className="space-y-1.5 p-3 rounded-2xl bg-slate-900/75 border border-white/10">
            <label className="flex items-center gap-1.5 text-amber-300 text-xs font-semibold">
              <Sunrise className="h-3.5 w-3.5" /> Morning
            </label>
            <Input
              value={morningPlan}
              onChange={(e) => setMorningPlan(e.target.value)}
              placeholder="Workout, deep work..."
              className="bg-slate-950/60 border-white/10 h-9 rounded-xl text-xs text-slate-100 placeholder:text-slate-500"
            />
          </div>
          <div className="space-y-1.5 p-3 rounded-2xl bg-slate-900/75 border border-white/10">
            <label className="flex items-center gap-1.5 text-cyan-300 text-xs font-semibold">
              <Sun className="h-3.5 w-3.5" /> Afternoon
            </label>
            <Input
              value={afternoonPlan}
              onChange={(e) => setAfternoonPlan(e.target.value)}
              placeholder="Meetings, study..."
              className="bg-slate-950/60 border-white/10 h-9 rounded-xl text-xs text-slate-100 placeholder:text-slate-500"
            />
          </div>
          <div className="space-y-1.5 p-3 rounded-2xl bg-slate-900/75 border border-white/10">
            <label className="flex items-center gap-1.5 text-indigo-300 text-xs font-semibold">
              <Moon className="h-3.5 w-3.5" /> Evening
            </label>
            <Input
              value={eveningPlan}
              onChange={(e) => setEveningPlan(e.target.value)}
              placeholder="Review, unwind..."
              className="bg-slate-950/60 border-white/10 h-9 rounded-xl text-xs text-slate-100 placeholder:text-slate-500"
            />
          </div>
        </div>
      </div>

      {/* Tasks Section */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-2.5">
          <span className="p-1.5 rounded-lg bg-cyan-500/15 text-cyan-300">
            <ListTodo className="h-4 w-4" />
          </span>
          <h3 className="text-sm font-bold text-slate-100">Today&apos;s Tasks</h3>
        </div>
        <Textarea
          value={tasks}
          onChange={(e) => setTasks(e.target.value)}
          placeholder="List the key tasks you want to complete today..."
          className="bg-slate-900/75 border-white/15 rounded-2xl min-h-[80px] p-3.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/50"
        />
      </div>

      {/* Budget + Priority + Hours */}
      <div className="grid sm:grid-cols-2 gap-3.5">
        <div className="space-y-1.5">
          <label className="flex items-center gap-1.5 text-slate-400 text-xs uppercase tracking-wider font-bold">
            <DollarSign className="h-3.5 w-3.5 text-emerald-400" /> Day Budget (₹)
          </label>
          <Input
            type="number"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="0"
            className="bg-slate-900/75 border-white/15 h-10 rounded-xl text-slate-100 placeholder:text-slate-500"
          />
        </div>
        <div className="space-y-1.5">
          <label className="flex items-center gap-1.5 text-slate-400 text-xs uppercase tracking-wider font-bold">
            <Sparkles className="h-3.5 w-3.5 text-amber-400" /> Top Priority
          </label>
          <Input
            value={importantWork}
            onChange={(e) => setImportantWork(e.target.value)}
            placeholder="Most important outcome..."
            className="bg-slate-900/75 border-white/15 h-10 rounded-xl text-slate-100 placeholder:text-slate-500"
          />
        </div>
        <div className="space-y-1.5">
          <label className="flex items-center gap-1.5 text-slate-400 text-xs uppercase tracking-wider font-bold">
            <GraduationCap className="h-3.5 w-3.5 text-sky-400" /> Study Hours
          </label>
          <Input
            type="number"
            value={studyHours}
            onChange={(e) => setStudyHours(e.target.value)}
            placeholder="0"
            className="bg-slate-900/75 border-white/15 h-10 rounded-xl text-slate-100 placeholder:text-slate-500"
          />
        </div>
        <div className="space-y-1.5">
          <label className="flex items-center gap-1.5 text-slate-400 text-xs uppercase tracking-wider font-bold">
            <Briefcase className="h-3.5 w-3.5 text-purple-400" /> Work Hours
          </label>
          <Input
            type="number"
            value={workingHours}
            onChange={(e) => setWorkingHours(e.target.value)}
            placeholder="0"
            className="bg-slate-900/75 border-white/15 h-10 rounded-xl text-slate-100 placeholder:text-slate-500"
          />
        </div>
      </div>

      {/* Diary Section */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="p-1.5 rounded-lg bg-purple-500/15 text-purple-300">
              <BookOpen className="h-4 w-4" />
            </span>
            <h3 className="text-sm font-bold text-slate-100">Daily Diary &amp; Reflection</h3>
          </div>
          {diaryNote.length > 0 && (
            <span className="text-purple-300/70 text-xs">{diaryNote.length} chars</span>
          )}
        </div>
        <Textarea
          value={diaryNote}
          onChange={(e) => setDiaryNote(e.target.value)}
          placeholder="How is your day going? Capture thoughts, wins, or expenses..."
          className="bg-slate-900/75 border-purple-400/20 rounded-2xl min-h-[100px] p-3.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-purple-400/50 leading-relaxed"
        />
      </div>

      {/* Action Buttons */}
      <DialogFooter className="gap-2.5 flex-col sm:flex-row pt-2">
        <DialogClose asChild>
          <Button type="button" variant="ghost" className="rounded-full h-10 px-5 text-slate-400 hover:text-white">
            Cancel
          </Button>
        </DialogClose>
        <Button
          type="button"
          onClick={handleSave}
          className="rounded-full h-10 px-7 font-bold bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 hover:opacity-90 transition-opacity shadow-lg flex items-center gap-2"
        >
          {saved ? (
            <>
              <CheckCircle2 className="h-4 w-4" /> Saved!
            </>
          ) : (
            <>
              <Save className="h-4 w-4" /> Save Day Plan
            </>
          )}
        </Button>
      </DialogFooter>
    </div>
  );
}
