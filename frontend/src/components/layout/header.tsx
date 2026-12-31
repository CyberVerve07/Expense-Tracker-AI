"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Sparkles, LayoutDashboard, Calendar, Wind, Star, LogIn, LogOut, Cloud, Command, Newspaper } from 'lucide-react';
import { useQuantumStore } from '@/store/quantum-store';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import CommandPalette from '@/components/quantum/command-palette';

const navigation = [
  { name: 'Calendar', href: '/', icon: Calendar },
  { name: 'Newspaper', href: '/newspaper', icon: Newspaper },
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, userProfile, zenMode, toggleZenMode, isSyncing, logout } = useQuantumStore();
  const { toast } = useToast();
  const [commandOpen, setCommandOpen] = useState(false);

  const handleLogin = () => {
    router.push("/login");
  };

  const handleLogout = () => {
    logout();
    toast({ title: "Signed Out", description: "You are now in local offline mode." });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4 pointer-events-none">
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="pointer-events-auto flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFFDF9]/95 backdrop-blur-md border border-[#E2D9C8] shadow-[0_8px_28px_rgba(28,25,23,0.08)]"
      >
        <Link href="/" className="flex items-center gap-2 mr-3">
          <div className="p-2 rounded-full bg-[#1C1917] text-[#FAF7F2] shadow-sm">
            <Sparkles className="h-4 w-4" />
          </div>
          <span className="font-outfit font-bold tracking-tight text-stone-900 hidden sm:inline-block">
            AI Tracker
          </span>
          <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider bg-amber-50 text-amber-800 border border-amber-200">
            2027
          </span>
        </Link>
        
        <div className="flex items-center gap-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.name} href={item.href}>
                <Button
                  variant="ghost"
                  size="sm"
                  className={cn(
                    "rounded-full px-4 transition-all duration-200 gap-2 font-medium",
                    isActive 
                      ? "bg-slate-900 text-white hover:bg-slate-800 shadow-sm" 
                      : "hover:bg-slate-100 text-slate-600 hover:text-slate-900"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  <span className="hidden md:inline">{item.name}</span>
                </Button>
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2 ml-2 pl-4 border-l border-slate-200">
           <div className="hidden sm:flex flex-col items-end mr-1">
             <span className="text-xs font-bold text-blue-600">LVL {userProfile.level}</span>
             <span className="text-[10px] text-slate-500">{userProfile.tier}</span>
           </div>
           
           <div className="relative group cursor-help hidden sm:flex items-center justify-center p-2 rounded-full bg-blue-50 text-blue-600">
             <Star className="h-4 w-4" />
             <div className="absolute -bottom-8 bg-slate-900 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
               {userProfile.xp} XP
             </div>
           </div>

           {user && (
             <div className={cn("hidden lg:flex items-center gap-2 p-1 pl-3 rounded-full bg-emerald-50 border border-emerald-200 ml-1", isSyncing && "animate-pulse")}>
               <Cloud className={cn("h-3 w-3", isSyncing ? "text-blue-600" : "text-emerald-600")} />
               <span className="text-[10px] uppercase font-bold tracking-tight text-emerald-700">{isSyncing ? 'Syncing...' : 'Synced'}</span>
             </div>
           )}

           <div className="h-6 w-[1px] bg-slate-200 mx-1 hidden sm:block" />

           {user ? (
             <div className="flex items-center gap-3">
               <div className="relative h-9 w-9 rounded-full overflow-hidden border-2 border-cyan-400/50 shadow-[0_0_10px_rgba(34,211,238,0.3)]">
                 {user.avatarUrl ? (
                    <Image src={user.avatarUrl} alt={user.name || "User"} fill className="object-cover" />
                 ) : (
                    <div className="w-full h-full bg-cyan-500/20 text-cyan-200 flex items-center justify-center text-xs font-bold">
                      {(user.name?.[0] || user.email?.[0] || "U").toUpperCase()}
                    </div>
                 )}
               </div>
               <Button
                 variant="ghost"
                 size="icon"
                 onClick={handleLogout}
                 className="rounded-full hover:bg-rose-500/10 hover:text-rose-400 text-muted-foreground transition-colors"
               >
                 <LogOut className="h-4 w-4" />
               </Button>
             </div>
           ) : (
             <Button
               size="sm"
               onClick={handleLogin}
               className="rounded-full px-4 gap-1.5 bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
             >
               <LogIn className="h-3.5 w-3.5" />
               <span className="hidden sm:inline">Sign In</span>
             </Button>
           )}

           <Button
             variant="ghost"
             size="sm"
             onClick={() => setCommandOpen(true)}
             className="rounded-full px-3 gap-1.5 text-xs text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200"
             title="Open Command Palette (Ctrl+K)"
           >
             <Command className="h-3.5 w-3.5" />
             <span className="hidden sm:inline">K</span>
           </Button>

           <Button
             variant="ghost"
             size="icon"
             onClick={toggleZenMode}
             className={cn("rounded-full transition-all duration-300", zenMode ? "bg-blue-50 text-blue-600" : "text-slate-500 hover:bg-slate-100")}
           >
             <Wind className="h-4 w-4" />
           </Button>
        </div>
      </motion.nav>
      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
    </header>
  );
}
