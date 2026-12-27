"use client";

import { Bookmark, Clock, ArrowUpRight, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AuroraBadge, GlassSurface, type AuroraTone } from "../atoms";
import type { NewsArticle, NewsCategory } from "@/lib/newspaper-data";

const categoryToneMap: Record<NewsCategory, AuroraTone> = {
  "AI & ML": "cyan",
  Frontend: "indigo",
  "Backend & Java": "amber",
  "DevOps & Cloud": "emerald",
  Architecture: "rose",
};

interface ArticleCardProps {
  article: NewsArticle;
  isBookmarked: boolean;
  onRead: (article: NewsArticle) => void;
  onToggleBookmark: (id: string) => void;
  onDelete?: (id: string) => void;
  featured?: boolean;
}

export function ArticleCard({
  article,
  isBookmarked,
  onRead,
  onToggleBookmark,
  onDelete,
  featured = false,
}: ArticleCardProps) {
  return (
    <GlassSurface
      interactive
      radius="3xl"
      className={`p-6 flex flex-col justify-between bg-white ${
        featured ? "md:col-span-2 border-blue-200/80" : ""
      }`}
    >
      <div className="space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AuroraBadge tone={categoryToneMap[article.category]} className="normal-case tracking-normal">
              {article.category}
            </AuroraBadge>
            <span className="text-xs font-medium text-slate-400">{article.date}</span>
          </div>

          <div className="flex items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => onToggleBookmark(article.id)}
              className={`h-8 w-8 rounded-full ${
                isBookmarked ? "text-blue-600 bg-blue-50" : "text-slate-400 hover:text-slate-700"
              }`}
              title={isBookmarked ? "Remove bookmark" : "Save article"}
            >
              <Bookmark className={`h-4 w-4 ${isBookmarked ? "fill-current" : ""}`} />
            </Button>
            {onDelete && !article.id.startsWith("devnews-2027-") && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => onDelete(article.id)}
                className="h-8 w-8 rounded-full text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                title="Delete article"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onRead(article)}
          className="text-left group block w-full space-y-2"
        >
          <h3
            className={`font-outfit font-bold tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors ${
              featured ? "text-2xl md:text-3xl" : "text-lg md:text-xl"
            }`}
          >
            {article.title}
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
            {article.summary}
          </p>
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-5 mt-5 border-t border-slate-100">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="font-semibold text-slate-700">{article.author}</span>
          <span>·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" /> {article.readTime}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {article.tags.slice(0, 2).map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              className="text-[10px] border-slate-200 text-slate-500 bg-slate-50"
            >
              {tag}
            </Badge>
          ))}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onRead(article)}
            className="rounded-full h-8 px-3 text-xs font-semibold text-blue-600 hover:bg-blue-50 gap-1"
          >
            Read <ArrowUpRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </GlassSurface>
  );
}
