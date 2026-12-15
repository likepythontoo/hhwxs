import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { BookOpen, ArrowLeft, ChevronLeft, ChevronRight, Loader2, PenLine, Type, Share2 } from "lucide-react";
import QuoteCardDialog from "@/components/reader/QuoteCardDialog";
import { readerThemes, fontSizes, type ReaderThemeKey } from "@/components/reader/readerThemes";
import { shareJournal } from "@/components/reader/shareJournal";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface Journal {
  id: string;
  title: string;
  issue_number: string | null;
  year: number;
  month: number | null;
  description: string | null;
  cover_url: string | null;
}

interface Article {
  id: string;
  sort_order: number;
  section_title: string | null;
  title: string;
  author_name: string;
  genre: string | null;
  content: string;
}

/** Render article content with genre-aware typography */
const renderContent = (content: string, genre: string | null, size: number, onPick: (text: string) => void) => {
  const isPoetry = genre === "诗歌";
  const paragraphs = content.split(/\n+/).filter(p => p.trim());

  if (isPoetry) {
    return (
      <div className="flex flex-col items-center gap-1 py-4 font-serif leading-[2.2]" style={{ fontSize: size }}>
        {paragraphs.map((line, i) => (
          <p key={i} onClick={() => onPick(line)} title="点击生成金句卡片" className="cursor-pointer rounded px-1 transition hover:bg-black/5">
            {line}
          </p>
        ))}
      </div>
    );
  }

  // Prose: indent first line, generous spacing
  return (
    <div className="space-y-4 font-serif leading-[2]" style={{ fontSize: size }}>
      {paragraphs.map((para, i) => (
        <p key={i} onClick={() => onPick(para)} title="点击生成金句卡片" className="cursor-pointer indent-[2em] rounded transition hover:bg-black/5">
          {para}
        </p>
      ))}
    </div>
  );
};

const MoxiangReader = () => {
  const { id } = useParams<{ id: string }>();
  const [journal, setJournal] = useState<Journal | null>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(0); // 0 = cover, 1+ = articles
  const [themeKey, setThemeKey] = useState<ReaderThemeKey>(() => (localStorage.getItem("reader-theme") as ReaderThemeKey) || "parchment");
  const [sizeIdx, setSizeIdx] = useState(() => Number(localStorage.getItem("reader-size") ?? 1));
  const [quote, setQuote] = useState<string | null>(null);
  const [shareFallback, setShareFallback] = useState<string | null>(null);
  useEffect(() => { localStorage.setItem("reader-theme", themeKey); }, [themeKey]);
  useEffect(() => { localStorage.setItem("reader-size", String(sizeIdx)); }, [sizeIdx]);
  const theme = readerThemes[themeKey] || readerThemes.parchment;
  const fontSize = fontSizes[Math.min(Math.max(sizeIdx, 0), fontSizes.length - 1)];

  useEffect(() => {
    if (!id) return;
    const fetch = async () => {
      const [jRes, aRes] = await Promise.all([
        supabase.from("journals").select("id, title, issue_number, year, month, description, cover_url").eq("id", id).single(),
        supabase.from("journal_articles").select("id, sort_order, section_title, submission_id").eq("journal_id", id).order("sort_order"),
      ]);

      setJournal(jRes.data as Journal | null);

      if (aRes.data && aRes.data.length > 0) {
        const subIds = aRes.data.map((a: any) => a.submission_id);
        const { data: subs } = await supabase.from("submissions").select("id, title, author_name, genre, content").in("id", subIds);
        const subMap = new Map((subs || []).map((s: any) => [s.id, s]));

        const enriched: Article[] = aRes.data.map((a: any) => {
          const sub = subMap.get(a.submission_id);
          return {
            id: a.id,
            sort_order: a.sort_order,
            section_title: a.section_title,
            title: sub?.title || "未知",
            author_name: sub?.author_name || "未知",
            genre: sub?.genre || null,
            content: sub?.content || "",
          };
        });
        setArticles(enriched);
      }
      setLoading(false);
    };
    fetch();
  }, [id]);

  const pageTitle = currentPage > 0 && articles[currentPage - 1] ? `《${articles[currentPage - 1].title}》· ` : "";
  useEffect(() => {
    if (!journal) return;
    const prev = document.title;
    document.title = `${pageTitle}${journal.title} - 红湖文学社墨香阁`;
    return () => { document.title = prev; };
  }, [journal, pageTitle]);
  const share = async () => {
    const text = `${journal?.title ?? "墨香阁"}｜红湖文学社墨香阁，邀你一同品读`;
    const url = window.location.href;
    const result = await shareJournal({ title: journal?.title, text, url });
    if (result === "copied") toast.success("分享文案与链接已复制");
    if (result === "manual") setShareFallback(`${text}：${url}`);
  };

  const totalPages = articles.length + 1; // cover + articles
  const canPrev = currentPage > 0;
  const canNext = currentPage < totalPages - 1;

  if (loading) {
    return (
      <Layout>
        <div className="flex min-h-[60vh] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  if (!journal) {
    return (
      <Layout>
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
          <p className="text-muted-foreground">未找到该报刊</p>
          <Link to="/moxiang" className="text-sm text-primary hover:underline">← 返回报刊列表</Link>
        </div>
      </Layout>
    );
  }

  const currentArticle = currentPage > 0 ? articles[currentPage - 1] : null;

  return (
    <Layout>
      {/* Top bar */}
      <div className="sticky top-0 z-20 border-b border-border bg-card/95 backdrop-blur">
        <div className="container mx-auto flex items-center justify-between px-4 py-2">
          <Link to="/moxiang" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-3.5 w-3.5" />
            返回列表
          </Link>
          <span className="font-serif text-sm font-bold">{journal.title}</span>
          <span className="text-xs text-muted-foreground">{currentPage + 1} / {totalPages}</span>
        </div>
        <div className="container mx-auto flex flex-wrap items-center justify-center gap-2 px-4 pb-2 text-xs">
          {(Object.keys(readerThemes) as ReaderThemeKey[]).map((k) => (
            <button key={k} onClick={() => setThemeKey(k)} aria-pressed={themeKey === k}
              className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 transition ${themeKey === k ? "border-primary text-primary" : "border-border text-muted-foreground"}`}>
              <span className="h-3 w-3 rounded-full border border-border" style={{ background: readerThemes[k].card }} />
              {readerThemes[k].label}
            </button>
          ))}
          <span className="mx-1 h-4 w-px bg-border" />
          <button onClick={() => setSizeIdx((i) => Math.max(0, i - 1))} disabled={sizeIdx <= 0} className="rounded border border-border px-2 py-1 disabled:opacity-30" aria-label="缩小字号">A-</button>
          <Type className="h-3.5 w-3.5 text-muted-foreground" />
          <button onClick={() => setSizeIdx((i) => Math.min(fontSizes.length - 1, i + 1))} disabled={sizeIdx >= fontSizes.length - 1} className="rounded border border-border px-2 py-1 disabled:opacity-30" aria-label="放大字号">A+</button>
          <span className="mx-1 h-4 w-px bg-border" />
          <button onClick={share} className="flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-muted-foreground hover:text-primary"><Share2 className="h-3.5 w-3.5" />分享本期</button>
        </div>
      </div>

      {/* Reader */}
      <div className="min-h-[70vh] transition-colors" style={{ background: theme.page, color: theme.text }}>
        <div className="container mx-auto px-4 py-8">
          <div className="mx-auto max-w-2xl">
            {/* Cover page */}
            {currentPage === 0 && (
              <div className="flex flex-col items-center rounded-lg border border-border bg-card p-8 shadow-sm md:p-12">
                {journal.cover_url ? (
                  <img src={journal.cover_url} alt={journal.title} className="mb-6 max-h-[300px] rounded-lg object-contain shadow-md" />
                ) : (
                  <div className="mb-6 flex h-[200px] w-[160px] items-center justify-center rounded-lg bg-primary/5">
                    <BookOpen className="h-16 w-16 text-primary/20" />
                  </div>
                )}
                <h1 className="font-serif text-2xl font-bold tracking-wider md:text-3xl">{journal.title}</h1>
                {journal.issue_number && <p className="mt-1 text-sm text-muted-foreground">{journal.issue_number}</p>}
                <p className="mt-1 text-xs text-muted-foreground">{journal.year}年{journal.month ? `${journal.month}月` : ""}</p>
                {journal.description && (
                  <p className="mt-4 max-w-md text-center text-sm leading-relaxed text-muted-foreground">{journal.description}</p>
                )}

                {articles.length > 0 && (
                  <div className="mt-8 w-full">
                    <h3 className="mb-3 text-center font-serif text-sm font-semibold">— 目 录 —</h3>
                    <div className="space-y-1">
                      {articles.map((a, i) => (
                        <button
                          key={a.id}
                          onClick={() => setCurrentPage(i + 1)}
                          className="flex w-full items-center gap-3 rounded px-3 py-2 text-left text-sm transition hover:bg-secondary"
                        >
                          <span className="w-6 shrink-0 text-right text-xs text-muted-foreground">{i + 1}</span>
                          <div className="min-w-0 flex-1">
                            {a.section_title && <span className="mr-2 text-[10px] text-primary">【{a.section_title}】</span>}
                            <span className="font-medium">{a.title}</span>
                          </div>
                          <span className="shrink-0 text-xs text-muted-foreground">{a.author_name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Article page */}
            {currentArticle && (
              <article className="rounded-lg border border-black/10 p-6 shadow-sm md:p-10" style={{ background: theme.card, color: theme.text }}>
                {currentArticle.section_title && (
                  <p className="mb-2 text-center text-xs font-medium text-primary">— {currentArticle.section_title} —</p>
                )}
                <h2 className="text-center font-serif text-xl font-bold md:text-2xl">{currentArticle.title}</h2>
                <p className="mt-2 text-center text-sm text-muted-foreground">
                  {currentArticle.author_name}
                  {currentArticle.genre && <span className="ml-2 rounded bg-secondary px-2 py-0.5 text-[10px]">{currentArticle.genre}</span>}
                </p>
                <div className="mx-auto mt-4 h-px w-16 bg-primary/20" />
                <div className="mt-6">
                  {renderContent(currentArticle.content, currentArticle.genre, fontSize, setQuote)}
                </div>
                <p className="mt-8 flex items-center justify-center gap-1 text-[11px]" style={{ color: theme.muted }}>
                  <Share2 className="h-3 w-3" /> 点击任意段落，生成金句分享卡片
                </p>
              </article>
            )}

            {/* Navigation */}
            <div className="mt-6 flex items-center justify-between">
              <button
                onClick={() => setCurrentPage(p => p - 1)}
                disabled={!canPrev}
                className="flex items-center gap-1 rounded-lg px-4 py-2 text-sm transition hover:bg-card disabled:opacity-30"
              >
                <ChevronLeft className="h-4 w-4" />
                {currentPage === 1 ? "封面" : "上一篇"}
              </button>
              <div className="flex gap-1">
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i)}
                    className={`h-2 w-2 rounded-full transition ${i === currentPage ? "bg-primary" : "bg-border hover:bg-muted-foreground/40"}`}
                  />
                ))}
              </div>
              <button
                onClick={() => setCurrentPage(p => p + 1)}
                disabled={!canNext}
                className="flex items-center gap-1 rounded-lg px-4 py-2 text-sm transition hover:bg-card disabled:opacity-30"
              >
                下一篇
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <Dialog open={shareFallback !== null} onOpenChange={(open) => !open && setShareFallback(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>手动复制分享内容</DialogTitle></DialogHeader>
          <p className="text-sm text-muted-foreground">浏览器暂不支持自动分享或复制，请长按或选中下方内容复制。</p>
          <textarea aria-label="分享文案与链接" readOnly value={shareFallback ?? ""}
            onFocus={(event) => event.currentTarget.select()}
            className="min-h-32 w-full rounded-md border border-border bg-secondary/30 p-3 text-sm" />
        </DialogContent>
      </Dialog>
      {currentArticle && (
        <QuoteCardDialog open={!!quote} onOpenChange={(o) => !o && setQuote(null)} quote={quote || ""} title={currentArticle.title} author={currentArticle.author_name} />
      )}
    </Layout>
  );
};

export default MoxiangReader;
