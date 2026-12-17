"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ShieldCheck, Mail, Lock, User, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useQuantumStore } from "@/store/quantum-store";
import {
  fetchCurrentUser,
  getOAuthAuthorizationUrl,
  loginWithEmail,
  registerWithEmail,
} from "@/lib/auth/spring-auth";
import { useToast } from "@/hooks/use-toast";
import { AuthShell, NeonIconBox, OAuthButtonGroup } from "@/components/atomic";

function LoginContent() {
  const { user, setAuth } = useQuantumStore();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();

  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    if (user) {
      router.push("/dashboard");
    }
  }, [user, router]);

  // Handle OAuth2 callback redirect from Spring Boot (/login?token=...)
  useEffect(() => {
    const token = searchParams.get("token");
    if (!token) return;

    setIsLoading(true);
    fetchCurrentUser(token)
      .then((verifiedUser) => {
        setAuth(verifiedUser, token);
        toast({
          title: "OAuth2 Sign-In Successful",
          description: `Welcome back, ${verifiedUser.name}!`,
        });
        router.replace("/dashboard");
      })
      .catch((err) => {
        toast({
          variant: "destructive",
          title: "OAuth2 Verification Failed",
          description: err?.message || "Could not verify session token.",
        });
        setIsLoading(false);
      });
  }, [searchParams, setAuth, router, toast]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response =
        mode === "login"
          ? await loginWithEmail(email, password)
          : await registerWithEmail(name, email, password);

      setAuth(response.user, response.token);
      toast({
        title: mode === "login" ? "Welcome Back" : "Account Created",
        description: `Authenticated as ${response.user.email}`,
      });
      router.push("/dashboard");
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Authentication Failed",
        description: error?.message || "Please check your credentials and Spring Boot server.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleOAuthLogin = (provider: "google" | "github") => {
    window.location.href = getOAuthAuthorizationUrl(provider);
  };

  return (
    <AuthShell>
          {/* Header */}
          <div className="flex flex-col items-center text-center space-y-3">
            <NeonIconBox tone="cyan" size="lg">
              <ShieldCheck className="h-8 w-8" />
            </NeonIconBox>
            <div>
              <h1 className="text-3xl font-outfit font-black tracking-tight">
                QUANTUM <span className="text-gradient-cyan">AUTH</span>
              </h1>
              <p className="text-slate-400 text-xs uppercase tracking-[0.2em] mt-1">
                Spring Boot JWT · OAuth2 Protocol
              </p>
            </div>
          </div>

          {/* Mode Switcher */}
          <div className="grid grid-cols-2 gap-1 p-1 rounded-2xl bg-slate-950/60 border border-white/10">
            <button
              type="button"
              onClick={() => setMode("login")}
              className={`py-2 rounded-xl text-xs font-bold transition-all ${
                mode === "login"
                  ? "bg-cyan-500 text-slate-950 shadow"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setMode("register")}
              className={`py-2 rounded-xl text-xs font-bold transition-all ${
                mode === "register"
                  ? "bg-cyan-500 text-slate-950 shadow"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Email / Password Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {mode === "register" && (
              <div className="relative">
                <User className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <Input
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pl-10 h-11 bg-slate-900/75 border-white/15 rounded-xl text-slate-100 placeholder:text-slate-500"
                  required
                />
              </div>
            )}

            <div className="relative">
              <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <Input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 h-11 bg-slate-900/75 border-white/15 rounded-xl text-slate-100 placeholder:text-slate-500"
                required
              />
            </div>

            <div className="relative">
              <Lock className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <Input
                type="password"
                placeholder="Password (min 6 chars)"
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 h-11 bg-slate-900/75 border-white/15 rounded-xl text-slate-100 placeholder:text-slate-500"
                required
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 rounded-xl font-bold bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 hover:opacity-90 gap-2"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  {mode === "login" ? "Sign In" : "Create Account"}
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative flex items-center justify-center">
            <div className="border-t border-white/10 w-full" />
            <span className="px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 bg-[#0b1120] shrink-0">
              Or continue with OAuth2
            </span>
            <div className="border-t border-white/10 w-full" />
          </div>

          {/* OAuth2 Buttons */}
          <OAuthButtonGroup onOAuthLogin={handleOAuthLogin} />
    </AuthShell>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center mesh-gradient text-slate-200">
          <Loader2 className="h-8 w-8 animate-spin text-cyan-400" />
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  );
}
