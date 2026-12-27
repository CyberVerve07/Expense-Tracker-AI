"use client";

import { Button } from "@/components/ui/button";
import { Github } from "lucide-react";

interface OAuthButtonGroupProps {
  onOAuthLogin: (provider: "google" | "github") => void;
}

export function OAuthButtonGroup({ onOAuthLogin }: OAuthButtonGroupProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Button
        type="button"
        variant="outline"
        onClick={() => onOAuthLogin("google")}
        className="h-11 rounded-xl bg-white border-slate-200 hover:bg-slate-50 text-slate-800 gap-2 font-semibold shadow-sm"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#EA4335"
            d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.8-5.5 3.8-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.7-2.6C16.9 3.2 14.7 2.2 12 2.2 6.6 2.2 2.2 6.6 2.2 12S6.6 21.8 12 21.8c6.9 0 9.6-4.8 9.6-7.3 0-.5-.1-.9-.1-1.3H12z"
          />
        </svg>
        Google
      </Button>

      <Button
        type="button"
        variant="outline"
        onClick={() => onOAuthLogin("github")}
        className="h-11 rounded-xl bg-white border-slate-200 hover:bg-slate-50 text-slate-800 gap-2 font-semibold shadow-sm"
      >
        <Github className="w-4 h-4" />
        GitHub
      </Button>
    </div>
  );
}
