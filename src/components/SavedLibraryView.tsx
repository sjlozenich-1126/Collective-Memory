import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Check,
  Download,
  FileDown,
  Trash2,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { ArchiveArticle, ReadingPreferences } from '../types/archive';

interface SavedLibraryViewProps {
  articles: ArchiveArticle[];
  bookmarkedIds: string[];
  offlineSavedIds: string[];
  prefs: ReadingPreferences;
  isBrowserOnline: boolean;
  onOpenArticle: (articleId: string) => void;
  onToggleBookmark: (articleId: string) => void;
  onToggleOffline: (articleId: string) => void;
  onSaveAllOffline: () => void;
  onUpdatePrefs: (patch: Partial<ReadingPreferences>) => void;
}

export const SavedLibraryView: React.FC<SavedLibraryViewProps> = ({
  articles,
  bookmarkedIds,
  offlineSavedIds,
  prefs,
  isBrowserOnline,
  onOpenArticle,
  onToggleBookmark,
  onToggleOffline,
  onSaveAllOffline,
  onUpdatePrefs,
}) => {
  const [activeTab, setActiveTab] = useState<'bookmarks' | 'offline'>('bookmarks');
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const bookmarkedArticles = useMemo(
    () => articles.filter((a) => bookmarkedIds.includes(a.id)),
    [articles, bookmarkedIds]
  );

  const offlineArticles = useMemo(
    () => articles.filter((a) => offlineSavedIds.includes(a.id)),
    [articles, offlineSavedIds]
  );

  const estimatedKb = useMemo(() => {
    const serialized = JSON.stringify(offlineArticles);
    return Math.max(1, Math.round(new Blob([serialized]).size / 1024));
  }, [offlineArticles]);

  const handleExportOfflineBundle = () => {
    const bundleList = offlineArticles.length > 0 ? offlineArticles : bookmarkedArticles;
    if (bundleList.length === 0) return;

    const htmlBody = bundleList
      .map(
        (article) => `
      <article style="margin-bottom:48px;padding-bottom:32px;border-bottom:1px solid #ccc;">
        <p style="font-family:monospace;font-size:12px;color:#8a2b22;text-transform:uppercase;">
          ${article.chapterIndex}${article.caseNumber ? ` · Case ${article.caseNumber}` : ''} · ${article.dateLabel}
        </p>
        <h2 style="font-family:Georgia,serif;font-size:28px;margin:8px 0;">${article.title}</h2>
        <p style="font-style:italic;color:#444;">${article.subtitle}</p>
        <div style="background:#f4efe4;padding:16px;margin:16px 0;border:1px solid #d8d0be;">
          <p><strong>Human Recall:</strong> ${article.divergence.humanRecall}</p>
          <p><strong>System Recall:</strong> ${article.divergence.systemRecall}</p>
          <p><strong>Outcome:</strong> ${article.divergence.proceduralOutcome}</p>
        </div>
        ${article.sections
          .map(
            (s) => `
          <h3 style="font-size:20px;margin-top:24px;">${s.heading}</h3>
          ${s.paragraphs.map((p) => `<p style="line-height:1.75;">${p}</p>`).join('')}
        `
          )
          .join('')}
      </article>`
      )
      .join('');

    const fullHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Demopocrisy — Offline Reading Dossier</title>
</head>
<body style="max-width:740px;margin:40px auto;padding:0 20px;font-family:Georgia,serif;color:#1a1816;background:#fbf8f1;">
  <header style="border-bottom:2px solid #1a1816;padding-bottom:20px;margin-bottom:40px;">
    <h1 style="margin:0;letter-spacing:0.06em;">DEMOPOCRISY — COLLECTIVE MEMORY ARCHIVE</h1>
    <p style="font-family:monospace;font-size:12px;color:#555;">Offline Reading Bundle · Exported ${new Date().toLocaleDateString()} · ${bundleList.length} Chapters</p>
  </header>
  ${htmlBody}
</body>
</html>`;

    const blob = new Blob([fullHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `demopocrisy-offline-dossier-${new Date().toISOString().slice(0, 10)}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setExportNotice(`Exported ${bundleList.length} chapter(s) as a standalone offline HTML dossier.`);
  };

  const displayList = activeTab === 'bookmarks' ? bookmarkedArticles : offlineArticles;

  return (
    <div className="archival-grain min-h-screen">
      <section className="border-b border-[#ece6da]/12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#c59b57]">
            Personal Reading Room &amp; Offline Cache
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-[#ece6da] mt-3">
            Saved Articles &amp; Offline Reading Mode
          </h1>
          <p className="font-serif text-lg text-[#b5aea0] mt-3 max-w-2xl leading-relaxed">
            Keep key arrest dossiers bookmarked, store full narrative text locally in your browser
            for uninterrupted offline reading, or export a standalone HTML reading file.
          </p>

          {/* Offline Mode Controls Panel */}
          <div className="mt-8 p-6 bg-[#151413] border border-[#ece6da]/14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 space-y-2">
              <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider">
                {prefs.offlineMode || !isBrowserOnline ? (
                  <WifiOff className="w-4 h-4 text-[#c59b57]" />
                ) : (
                  <Wifi className="w-4 h-4 text-[#ece6da]" />
                )}
                <span className="text-[#ece6da]">
                  {prefs.offlineMode
                    ? 'Offline Reading Mode Enabled'
                    : isBrowserOnline
                      ? 'Online — Local Cache Active'
                      : 'Browser Offline — Serving Cached Archive'}
                </span>
              </div>
              <p className="font-serif text-sm text-[#9c9588]">
                {offlineArticles.length} of {articles.length} chapters stored locally ({estimatedKb}{' '}
                KB cached). Enabling Offline Reading Mode prioritizes local storage and paper-clean
                reading without external dependencies.
              </p>
            </div>

            <div className="lg:col-span-6 flex flex-wrap items-center lg:justify-end gap-3">
              <button
                type="button"
                onClick={() => onUpdatePrefs({ offlineMode: !prefs.offlineMode })}
                className={`px-4 py-2.5 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                  prefs.offlineMode
                    ? 'bg-[#c59b57] text-[#141312] font-semibold'
                    : 'bg-[#1c1b19] text-[#ece6da] border border-[#ece6da]/20 hover:border-[#c59b57]'
                }`}
              >
                {prefs.offlineMode ? 'Exit Offline Mode' : 'Enable Offline Mode'}
              </button>

              <button
                type="button"
                onClick={onSaveAllOffline}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 font-mono text-xs uppercase tracking-wider border border-[#ece6da]/20 text-[#ece6da] hover:border-[#c59b57] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                Cache All Chapters
              </button>

              <button
                type="button"
                onClick={handleExportOfflineBundle}
                disabled={offlineArticles.length === 0 && bookmarkedArticles.length === 0}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 font-mono text-xs uppercase tracking-wider bg-[#c83e32] text-white hover:bg-[#a93228] disabled:opacity-40 transition-colors cursor-pointer whitespace-nowrap"
              >
                <FileDown className="w-3.5 h-3.5" />
                Export HTML Reader
              </button>
            </div>
          </div>

          {exportNotice && (
            <p className="mt-4 font-mono text-xs text-[#c59b57]">{exportNotice}</p>
          )}
        </div>
      </section>

      {/* Tabs & Saved Article List */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
        <div className="flex items-center gap-2 pb-6 border-b border-[#ece6da]/12" role="tablist">
          <button
            role="tab"
            aria-selected={activeTab === 'bookmarks'}
            type="button"
            onClick={() => setActiveTab('bookmarks')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer ${
              activeTab === 'bookmarks'
                ? 'bg-[#ece6da] text-[#141312] font-semibold'
                : 'bg-[#151413] text-[#b5aea0] border border-[#ece6da]/14'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            Bookmarked ({bookmarkedArticles.length})
          </button>

          <button
            role="tab"
            aria-selected={activeTab === 'offline'}
            type="button"
            onClick={() => setActiveTab('offline')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer ${
              activeTab === 'offline'
                ? 'bg-[#ece6da] text-[#141312] font-semibold'
                : 'bg-[#151413] text-[#b5aea0] border border-[#ece6da]/14'
            }`}
          >
            <Check className="w-3.5 h-3.5" />
            Cached Offline ({offlineArticles.length})
          </button>
        </div>

        {displayList.length === 0 ? (
          <div className="py-16 text-center border-b border-[#ece6da]/12">
            <p className="font-display text-2xl uppercase text-[#ece6da]">
              {activeTab === 'bookmarks'
                ? 'No Bookmarked Chapters Yet'
                : 'No Chapters Cached Offline Yet'}
            </p>
            <p className="font-serif text-sm text-[#9c9588] mt-2 max-w-md mx-auto">
              Use the Bookmark or Save Offline actions on any chapter in the Archive to build your
              personal reading library.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#ece6da]/12">
            {displayList.map((article) => (
              <div
                key={article.id}
                className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-5"
              >
                <div className="max-w-3xl">
                  <p className="font-mono text-xs text-[#9c9588] tabular-case">
                    <span className="text-[#c59b57]">{article.chapterIndex}</span>
                    {article.caseNumber ? ` · Case ${article.caseNumber}` : ''} ·{' '}
                    {article.dateLabel} · {article.readMinutes} min read
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article.id)}
                    className="text-left cursor-pointer group"
                  >
                    <h2 className="font-display text-2xl font-bold text-[#ece6da] group-hover:text-[#c59b57] transition-colors mt-1.5">
                      {article.title}
                    </h2>
                  </button>
                  <p className="font-serif text-sm text-[#b5aea0] mt-2 line-clamp-2">
                    {article.excerpt}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#ece6da] text-[#141312] font-mono text-xs uppercase tracking-wider hover:bg-white transition-colors cursor-pointer"
                  >
                    Read
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  {activeTab === 'bookmarks' ? (
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(article.id)}
                      aria-label="Remove bookmark"
                      className="p-2 border border-[#ece6da]/18 text-[#9c9588] hover:text-[#c83e32] hover:border-[#c83e32] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onToggleOffline(article.id)}
                      aria-label="Remove offline cache"
                      className="p-2 border border-[#ece6da]/18 text-[#9c9588] hover:text-[#c83e32] hover:border-[#c83e32] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
