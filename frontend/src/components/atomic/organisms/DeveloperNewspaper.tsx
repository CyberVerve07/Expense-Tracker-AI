"use client";

import { useMemo, useState } from "react";
import { Newspaper, Plus, Search, Bookmark, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useQuantumStore } from "@/store/quantum-store";
import { useToast } from "@/hooks/use-toast";
import type { NewsArticle, NewsCategory } from "@/lib/newspaper-data";
import { AuroraBadge, GlassSurface } from "../atoms";
import { ArticleCard } from "../molecules";

const CATEGORIES: Array<"All" | "Saved" | NewsCategory> = [
  "All",
  "AI & ML",
  "Frontend",
  "Backend & Java",
  "DevOps & Cloud",
  "Architecture",
  "Saved",
];

export function DeveloperNewspaper() {
  const {
    articles,
    bookmarkedArticleIds,
    addArticle,
    deleteArticle,
    toggleBookmarkArticle,
  } = useQuantumStore();
  const { toast } = useToast();

  const [selectedCategory, setSelectedCategory] = useState<"All" | "Saved" | NewsCategory>("All");
  const [search, setSearch] = useState("");
  const [readingArticle, setReadingArticle] = useState<NewsArticle | null>(null);
  const [isPublishOpen, setIsPublishOpen] = useState(false);

  // Publish form state
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<NewsCategory>("AI & ML");
  const [author, setAuthor] = useState("Developer Desk");
  const [date, setDate] = useState("2027-01-05");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [tagsText, setTagsText] = useState("AI, 2027, Engineering");

  const filteredArticles = useMemo(() => {
    const q = search.trim().toLowerCase();
    return articles.filter((a) => {
      if (selectedCategory === "Saved" && !bookmarkedArticleIds.includes(a.id)) {
        return false;
      }
      if (
        selectedCategory !== "All" &&
        selectedCategory !== "Saved" &&
        a.category !== selectedCategory
      ) {
        return false;
      }
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [articles, bookmarkedArticleIds, selectedCategory, search]);

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim() || !content.trim()) return;

    const wordCount = content.trim().split(/\s+/).length;
    const readMinutes = Math.max(1, Math.ceil(wordCount / 180));
    const tags = tagsText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    addArticle({
      title: title.trim(),
      summary: summary.trim(),
      content: content.trim(),
      category,
      author: author.trim() || "Developer Desk",
      date,
      readTime: `${readMinutes} min read`,
      tags: tags.length > 0 ? tags : [category],
    });

    toast({
      title: "Article Published (+15 XP)",
      description: `"${title.trim()}" is now live in the 2027 Developer Newspaper.`,
    });

    setTitle("");
    setSummary("");
    setContent("");
    setIsPublishOpen(false);
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">
      {/* Editorial Masthead */}
      <GlassSurface className="p-6 md:p-8 bg-[#FFFDF9] border-[#E2D9C8]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <AuroraBadge tone="cyan" className="normal-case tracking-normal font-semibold">
              <Newspaper className="h-3.5 w-3.5" /> 2027 Daily Developer Edition
            </AuroraBadge>
            <h1 className="text-3xl md:text-5xl font-outfit font-bold tracking-[-0.03em] text-slate-900">
              The Developer <span className="text-blue-600">Newspaper</span>
            </h1>
            <p className="text-sm md:text-base text-slate-500 max-w-2xl">
              Daily curated AI, Frontend, Java, and Cloud engineering dispatches for 2027 — read editions or upload your own technical articles.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="px-4 py-2 rounded-2xl bg-slate-50 border border-slate-200 text-right">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Editions</p>
              <p className="text-lg font-outfit font-bold tabular-nums text-slate-900">{articles.length}</p>
            </div>
            <Button
              onClick={() => setIsPublishOpen(true)}
              className="rounded-full h-11 px-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold gap-2 shadow-sm"
            >
              <Plus className="h-4 w-4" /> Upload Article
            </Button>
          </div>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  selectedCategory === cat
                    ? "bg-slate-900 border-slate-900 text-white"
                    : "bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                {cat === "Saved" ? `Saved (${bookmarkedArticleIds.length})` : cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search AI news, tags, topics..."
              className="pl-10 h-10 bg-slate-50 border-slate-200 rounded-full text-sm text-slate-900"
            />
          </div>
        </div>
      </GlassSurface>

      {/* Newspaper Grid */}
      {filteredArticles.length === 0 ? (
        <GlassSurface className="p-12 text-center bg-white">
          <Sparkles className="h-8 w-8 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-600 font-medium">No articles match your filter.</p>
          <p className="text-slate-400 text-sm mt-1">Try another category or upload a new 2027 edition.</p>
        </GlassSurface>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {filteredArticles.map((article, idx) => (
            <ArticleCard
              key={article.id}
              article={article}
              featured={idx === 0 && selectedCategory === "All" && !search}
              isBookmarked={bookmarkedArticleIds.includes(article.id)}
              onRead={setReadingArticle}
              onToggleBookmark={toggleBookmarkArticle}
              onDelete={deleteArticle}
            />
          ))}
        </div>
      )}

      {/* Article Reader Dialog */}
      <Dialog open={!!readingArticle} onOpenChange={(open) => !open && setReadingArticle(null)}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl bg-white border border-slate-200 text-slate-900 rounded-3xl p-6 md:p-8 shadow-2xl">
          {readingArticle && (
            <>
              <DialogHeader className="space-y-3 pr-8">
                <div className="flex flex-wrap items-center gap-2">
                  <AuroraBadge tone="cyan" className="normal-case tracking-normal">
                    {readingArticle.category}
                  </AuroraBadge>
                  <span className="text-xs text-slate-400">{readingArticle.date}</span>
                  <span className="text-xs text-slate-400">·</span>
                  <span className="text-xs text-slate-500">{readingArticle.readTime}</span>
                </div>
                <DialogTitle className="text-2xl md:text-3xl font-outfit font-bold tracking-tight text-slate-900 leading-snug">
                  {readingArticle.title}
                </DialogTitle>
                <DialogDescription className="text-sm text-slate-500">
                  By <span className="font-semibold text-slate-700">{readingArticle.author}</span>
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-5 mt-4">
                <p className="text-base font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-2xl p-4 leading-relaxed">
                  {readingArticle.summary}
                </p>
                <div className="text-sm md:text-base text-slate-700 leading-relaxed whitespace-pre-line">
                  {readingArticle.content}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
                  <div className="flex flex-wrap gap-1.5">
                    {readingArticle.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs border-slate-200 text-slate-600 bg-slate-50">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => toggleBookmarkArticle(readingArticle.id)}
                    className="rounded-full gap-1.5 border-slate-200"
                  >
                    <Bookmark
                      className={`h-3.5 w-3.5 ${
                        bookmarkedArticleIds.includes(readingArticle.id)
                          ? "fill-blue-600 text-blue-600"
                          : ""
                      }`}
                    />
                    {bookmarkedArticleIds.includes(readingArticle.id) ? "Saved" : "Save"}
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Upload / Publish Article Dialog */}
      <Dialog open={isPublishOpen} onOpenChange={setIsPublishOpen}>
        <DialogContent className="max-h-[88vh] overflow-y-auto sm:max-w-xl bg-white border border-slate-200 text-slate-900 rounded-3xl p-6 md:p-8 shadow-2xl">
          <DialogHeader className="pr-8">
            <DialogTitle className="text-2xl font-outfit font-bold text-slate-900">
              Publish 2027 Developer Article
            </DialogTitle>
            <DialogDescription className="text-sm text-slate-500">
              Upload an AI or engineering news story to today&apos;s newspaper edition (+15 XP).
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handlePublish} className="space-y-4 mt-2">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Headline</label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Open-Source Reasoning Models Hit New Latency Milestone"
                className="bg-slate-50 border-slate-200 rounded-xl"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as NewsCategory)}
                  className="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900"
                >
                  <option value="AI & ML">AI &amp; ML</option>
                  <option value="Frontend">Frontend</option>
                  <option value="Backend & Java">Backend &amp; Java</option>
                  <option value="DevOps & Cloud">DevOps &amp; Cloud</option>
                  <option value="Architecture">Architecture</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Author</label>
                <Input
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="bg-slate-50 border-slate-200 rounded-xl"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Edition Date</label>
                <Input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="bg-slate-50 border-slate-200 rounded-xl text-xs"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Summary</label>
              <Textarea
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="2-line editorial summary..."
                className="bg-slate-50 border-slate-200 rounded-xl min-h-[70px]"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Full Article</label>
              <Textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write or paste the full developer news article..."
                className="bg-slate-50 border-slate-200 rounded-xl min-h-[140px]"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Tags (comma separated)</label>
              <Input
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                className="bg-slate-50 border-slate-200 rounded-xl"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="ghost" onClick={() => setIsPublishOpen(false)} className="rounded-full">
                Cancel
              </Button>
              <Button type="submit" className="rounded-full px-7 bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                Publish Edition
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
