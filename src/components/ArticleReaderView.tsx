import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Check,
  Download,
  Film,
  MessageSquare,
  ShieldAlert,
  Sun,
  Moon,
  Type,
} from 'lucide-react';
import {
  ArchiveArticle,
  ReaderComment,
  ReadingPreferences,
} from '../types/archive';
import { ArchivalImage } from './ArchivalImage';
import { ArticleMediaEmbed } from './ArticleMediaEmbed';
import { HoverStoryPreview } from './HoverStoryPreview';
import { RevealSection } from './RevealSection';

interface ArticleReaderViewProps {
  article: ArchiveArticle;
  allArticles: ArchiveArticle[];
  comments: ReaderComment[];
  isBookmarked: boolean;
  isOfflineSaved: boolean;
  prefs: ReadingPreferences;
  onBack: () => void;
  onOpenArticle: (articleId: string) => void;
  onToggleBookmark: (articleId: string) => void;
  onToggleOffline: (articleId: string) => void;
  onUpdatePrefs: (patch: Partial<ReadingPreferences>) => void;
  onAddComment: (articleId: string, name: string, role: string, content: string) => ReaderComment;
}

export const ArticleReaderView: React.FC<ArticleReaderViewProps> = ({
  article,
  allArticles,
  comments,
  isBookmarked,
  isOfflineSaved,
  prefs,
  onBack,
  onOpenArticle,
  onToggleBookmark,
  onToggleOffline,
  onUpdatePrefs,
  onAddComment,
}) => {
  const [warningAccepted, setWarningAccepted] = useState(!article.triggerWarning.enabled);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [commentAuthor, setCommentAuthor] = useState('');
  const [commentRole, setCommentRole] = useState('');
  const [commentText, setCommentText] = useState('');
  const [commentFeedback, setCommentFeedback] = useState<string | null>(null);

  useEffect(() => {
    setWarningAccepted(!article.triggerWarning.enabled);
    setCommentFeedback(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [article.id, article.triggerWarning.enabled]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const relatedArticles = useMemo(() => {
    const direct = article.relatedIds
      .map((id) => allArticles.find((a) => a.id === id))
      .filter((a): a is ArchiveArticle => Boolean(a));
    if (direct.length >= 2) return direct;
    const extras = allArticles
      .filter((a) => a.id !== article.id && !direct.some((d) => d.id === a.id))
      .slice(0, 3 - direct.length);
    return [...direct, ...extras];
  }, [article, allArticles]);

  const approvedComments = useMemo(
    () => comments.filter((c) => c.articleId === article.id && c.status === 'approved'),
    [comments, article.id]
  );

  const mediaSummary = useMemo(() => {
    let photos = 1; // cover image
    let videos = article.coverVideoUrl ? 1 : 0;
    article.sections.forEach((sec) => {
      sec.media?.forEach((m) => {
        if (m.type === 'video') videos += 1;
        else if (m.type === 'gallery' && m.secondaryUrl) photos += 2;
        else photos += 1;
      });
    });
    return { photos, videos };
  }, [article]);

  const isPaperMode = prefs.paperSurface === 'archival-paper';

  const bodyFontClass =
    prefs.fontSize === 'xlarge'
      ? 'text-[1.22rem] leading-[1.85]'
      : prefs.fontSize === 'large'
        ? 'text-[1.12rem] leading-[1.82]'
        : 'text-[1.03rem] leading-[1.78]';

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    const created = onAddComment(article.id, commentAuthor, commentRole, commentText);
    setCommentAuthor('');
    setCommentRole('');
    setCommentText('');
    setCommentFeedback(
      created.status === 'approved'
        ? 'Your note has been published to the archive.'
        : 'Thank you. Your reader note has been submitted to the Admin Moderation Queue for review.'
    );
  };

  return (
    <div
      className={
        isPaperMode
          ? 'bg-[#f3ede0] text-[#1a1816] min-h-screen transition-colors duration-200'
          : 'bg-[#0d0d0c] text-[#ece6da] min-h-screen transition-colors duration-200'
      }
    >
      {/* Smooth thin reading progress rail */}
      <div
        aria-hidden="true"
        className="fixed top-16 left-0 right-0 h-0.5 z-30 bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-[#c83e32] transition-transform duration-150 origin-left"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>

      {/* Top Reader Utility Strip */}
      <div
        className={`border-b ${
          isPaperMode ? 'border-[#1a1816]/12 bg-[#eae3d2]' : 'border-[#ece6da]/12 bg-[#141312]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider hover:text-[#c83e32] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Archive
          </button>

          {/* Comfort & Offline Reader Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                onUpdatePrefs({
                  fontSize:
                    prefs.fontSize === 'standard'
                      ? 'large'
                      : prefs.fontSize === 'large'
                        ? 'xlarge'
                        : 'standard',
                })
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider border transition-colors cursor-pointer ${
                isPaperMode
                  ? 'border-[#1a1816]/20 hover:bg-[#1a1816]/8'
                  : 'border-[#ece6da]/16 hover:bg-[#1c1b19]'
              }`}
            >
              <Type className="w-3.5 h-3.5" />
              Text: {prefs.fontSize}
            </button>

            <button
              type="button"
              onClick={() =>
                onUpdatePrefs({
                  paperSurface: isPaperMode ? 'dark' : 'archival-paper',
                })
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider border transition-colors cursor-pointer ${
                isPaperMode
                  ? 'border-[#1a1816]/20 hover:bg-[#1a1816]/8'
                  : 'border-[#ece6da]/16 hover:bg-[#1c1b19]'
              }`}
            >
              {isPaperMode ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              {isPaperMode ? 'Dark Film' : 'Archival Paper'}
            </button>

            <button
              type="button"
              onClick={() => onToggleBookmark(article.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider border transition-colors cursor-pointer ${
                isBookmarked
                  ? 'bg-[#c59b57] text-[#141312] border-[#c59b57] font-medium'
                  : isPaperMode
                    ? 'border-[#1a1816]/20 hover:bg-[#1a1816]/8'
                    : 'border-[#ece6da]/16 hover:bg-[#1c1b19]'
              }`}
            >
              {isBookmarked ? (
                <BookmarkCheck className="w-3.5 h-3.5" />
              ) : (
                <Bookmark className="w-3.5 h-3.5" />
              )}
              {isBookmarked ? 'Bookmarked' : 'Bookmark'}
            </button>

            <button
              type="button"
              onClick={() => onToggleOffline(article.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider border transition-colors cursor-pointer ${
                isOfflineSaved
                  ? 'bg-[#c83e32] text-white border-[#c83e32] font-medium'
                  : isPaperMode
                    ? 'border-[#1a1816]/20 hover:bg-[#1a1816]/8'
                    : 'border-[#ece6da]/16 hover:bg-[#1c1b19]'
              }`}
            >
              {isOfflineSaved ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              {isOfflineSaved ? 'Saved Offline' : 'Save Offline'}
            </button>
          </div>
        </div>
      </div>

      {/* Article Masthead */}
      <header className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-10 border-b border-current/12">
        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs tracking-wide tabular-case opacity-80">
            <span className="text-[#c83e32] font-semibold">{article.chapterIndex}</span>
            <span aria-hidden="true">·</span>
            <span>{article.category}</span>
            {article.caseNumber && (
              <>
                <span aria-hidden="true">·</span>
                <span>Case No. {article.caseNumber}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span>{article.dateLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readMinutes} min read</span>
            <span aria-hidden="true">·</span>
            <span>
              {mediaSummary.photos} {mediaSummary.photos === 1 ? 'photo' : 'photos'}
            </span>
            {mediaSummary.videos > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-[#c59b57]">
                  <Film className="w-3 h-3" />
                  {mediaSummary.videos} {mediaSummary.videos === 1 ? 'video' : 'videos'}
                </span>
              </>
            )}
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight leading-[1.06] mt-4 headline-balance">
            {article.title}
          </h1>

          <p
            className={`font-serif text-lg sm:text-xl mt-5 leading-relaxed ${
              isPaperMode ? 'text-[#3b362f]' : 'text-[#c8c1b4]'
            }`}
          >
            {article.subtitle}
          </p>

          <p className="font-mono text-xs mt-5 opacity-70">
            Compiled by {article.author} · Last updated {article.updatedAt}
          </p>
        </div>
      </header>

      {/* Trigger Warning / Content Advisory Gate */}
      {!warningAccepted && article.triggerWarning.enabled ? (
        <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16">
          <div
            className={`p-8 sm:p-10 border ${
              isPaperMode
                ? 'bg-[#eae3d2] border-[#c83e32]/50'
                : 'bg-[#171413] border-[#c83e32]/50'
            }`}
          >
            <div className="flex items-center gap-3 text-[#c83e32]">
              <ShieldAlert className="w-6 h-6 shrink-0" />
              <h2 className="font-display text-2xl uppercase tracking-wide font-bold">
                Content &amp; Trigger Advisory
              </h2>
            </div>

            <p className="font-serif text-base sm:text-lg mt-4 leading-relaxed">
              {article.triggerWarning.summary}
            </p>

            <div className="mt-5 pt-4 border-t border-current/12">
              <p className="font-mono text-xs uppercase tracking-wider opacity-75">
                Documented Subjects in This Chapter:
              </p>
              <p className="font-mono text-xs mt-2 text-[#c83e32]">
                {article.triggerWarning.topics.join(' · ')}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setWarningAccepted(true)}
                className="px-6 py-3 bg-[#c83e32] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#a93228] transition-colors cursor-pointer"
              >
                Proceed to Full Narrative
              </button>
              <button
                type="button"
                onClick={onBack}
                className="px-5 py-3 border border-current/25 font-mono text-xs uppercase tracking-widest hover:opacity-80 transition-opacity cursor-pointer"
              >
                Return to Archive
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
          {/* Two-Column Asymmetric Reading Layout (70% prose / 30% dossier rail) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Main Long-Form Narrative Column */}
            <main className="lg:col-span-8">
              <div className="mb-10 space-y-8">
                {article.coverVideoUrl && (
                  <ArticleMediaEmbed
                    isPaperMode={isPaperMode}
                    block={{
                      id: `cover-video-${article.id}`,
                      type: 'video',
                      layout: 'inline',
                      url: article.coverVideoUrl,
                      posterUrl: article.coverVideoPoster || article.coverImage,
                      caption:
                        article.coverVideoCaption ||
                        `Lead documentary video exhibit for ${article.title}`,
                      exhibitCode: 'REEL-01',
                    }}
                  />
                )}

                <ArchivalImage
                  src={article.coverImage}
                  alt={article.title}
                  caption={article.coverCaption}
                  sensitive={article.coverSensitive}
                  aspectClass="aspect-[16/9]"
                />
              </div>

              {/* Human Recall vs. System Recall Divergence Box */}
              <RevealSection>
                <div
                  className={`p-6 sm:p-7 mb-12 border ${
                    isPaperMode
                      ? 'bg-[#eae3d2] border-[#1a1816]/18'
                      : 'bg-[#151413] border-[#ece6da]/14'
                  }`}
                >
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#c83e32]">
                    Memory Divergence Summary
                    {article.caseNumber ? ` · Case ${article.caseNumber}` : ''}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4 pt-4 border-t border-current/12">
                    <div>
                      <h3 className="font-display text-sm uppercase tracking-wider text-[#c59b57]">
                        Human Memory (Lived Recall)
                      </h3>
                      <p className="font-serif text-sm mt-2 leading-relaxed opacity-90">
                        {article.divergence.humanRecall}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-display text-sm uppercase tracking-wider text-[#c83e32]">
                        System Memory (Institutional Record)
                      </h3>
                      <p className="font-serif text-sm mt-2 leading-relaxed opacity-90">
                        {article.divergence.systemRecall}
                      </p>
                    </div>
                  </div>

                  {article.divergence.mediaFraming && (
                    <div className="mt-5 pt-4 border-t border-current/10">
                      <h3 className="font-display text-sm uppercase tracking-wider opacity-80">
                        Media Memory (Public Framing)
                      </h3>
                      <p className="font-serif text-sm mt-1.5 leading-relaxed opacity-85">
                        {article.divergence.mediaFraming}
                      </p>
                    </div>
                  )}

                  <div className="mt-5 pt-4 border-t border-current/10 font-mono text-xs opacity-80">
                    Outcome: {article.divergence.proceduralOutcome}
                  </div>
                </div>
              </RevealSection>

              {/* Narrative Chapters */}
              <div className="max-w-2xl space-y-12">
                {article.sections.map((section, idx) => (
                  <RevealSection key={section.id}>
                    <section id={section.id} className="scroll-mt-24">
                      <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight headline-balance">
                        {section.heading}
                      </h2>

                      <div className={`mt-5 space-y-5 font-serif ${bodyFontClass}`}>
                        {section.paragraphs.map((paragraph, pIdx) => (
                          <p
                            key={pIdx}
                            className={
                              idx === 0 && pIdx === 0
                                ? isPaperMode
                                  ? 'editorial-dropcap-paper'
                                  : 'editorial-dropcap'
                                : undefined
                            }
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>

                      {section.pullQuote && (
                        <blockquote className="my-9 py-6 border-y border-current/18 font-serif italic text-xl sm:text-2xl leading-snug">
                          “{section.pullQuote}”
                        </blockquote>
                      )}

                      {section.marginNote && (
                        <aside
                          className={`mt-6 p-4 font-mono text-xs leading-relaxed border ${
                            isPaperMode
                              ? 'bg-[#e6decb] border-[#1a1816]/15 text-[#3e3830]'
                              : 'bg-[#171614] border-[#ece6da]/12 text-[#b5aea0]'
                          }`}
                        >
                          Archival Margin Note: {section.marginNote}
                        </aside>
                      )}

                      {section.media && section.media.length > 0 && (
                        <div className="mt-8 space-y-8">
                          {section.media.map((block) => (
                            <ArticleMediaEmbed
                              key={block.id}
                              block={block}
                              isPaperMode={isPaperMode}
                            />
                          ))}
                        </div>
                      )}
                    </section>
                  </RevealSection>
                ))}
              </div>

              {/* Inline Hover Cross-References */}
              {relatedArticles.length > 0 && (
                <div className="mt-14 pt-8 border-t border-current/15 max-w-2xl">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#c59b57]">
                    Continue the Chronological Thread (Hover to Preview)
                  </p>
                  <ul className="mt-4 space-y-3">
                    {relatedArticles.map((rel) => (
                      <li key={rel.id} className="text-base">
                        <HoverStoryPreview
                          article={rel}
                          onSelect={onOpenArticle}
                          variant="inline"
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Community Witness & Reader Notes (Moderated Comments) */}
              <section
                id="reader-notes"
                className="mt-16 pt-10 border-t border-current/15 max-w-2xl"
              >
                <div className="flex items-center gap-2.5">
                  <MessageSquare className="w-5 h-5 text-[#c59b57]" />
                  <h2 className="font-display text-2xl uppercase font-bold tracking-tight">
                    Reader Notes &amp; Witness Reflections ({approvedComments.length})
                  </h2>
                </div>
                <p className="font-serif text-sm opacity-80 mt-2">
                  Comments are moderated through the Editorial Desk to maintain a factual,
                  respectful public archive.
                </p>

                {/* Comment Submission Form */}
                <form
                  onSubmit={handleSubmitComment}
                  className={`mt-6 p-5 border space-y-4 ${
                    isPaperMode
                      ? 'bg-[#eae3d2] border-[#1a1816]/15'
                      : 'bg-[#151413] border-[#ece6da]/12'
                  }`}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider opacity-75 mb-1.5">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={commentAuthor}
                        onChange={(e) => setCommentAuthor(e.target.value)}
                        placeholder="e.g. Jordan Mercer"
                        className={`w-full px-3.5 py-2 text-sm font-serif border focus:outline-none focus:border-[#c59b57] ${
                          isPaperMode
                            ? 'bg-[#f7f2e7] border-[#1a1816]/20 text-[#1a1816]'
                            : 'bg-[#0d0d0c] border-[#ece6da]/18 text-[#ece6da]'
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider opacity-75 mb-1.5">
                        Context / Role (Optional)
                      </label>
                      <input
                        type="text"
                        value={commentRole}
                        onChange={(e) => setCommentRole(e.target.value)}
                        placeholder="e.g. Seattle Resident, Researcher"
                        className={`w-full px-3.5 py-2 text-sm font-serif border focus:outline-none focus:border-[#c59b57] ${
                          isPaperMode
                            ? 'bg-[#f7f2e7] border-[#1a1816]/20 text-[#1a1816]'
                            : 'bg-[#0d0d0c] border-[#ece6da]/18 text-[#ece6da]'
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider opacity-75 mb-1.5">
                      Reflection or Archival Note
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Share a reflection, correction, or parallel experience..."
                      className={`w-full px-3.5 py-2.5 text-sm font-serif border focus:outline-none focus:border-[#c59b57] ${
                        isPaperMode
                          ? 'bg-[#f7f2e7] border-[#1a1816]/20 text-[#1a1816]'
                          : 'bg-[#0d0d0c] border-[#ece6da]/18 text-[#ece6da]'
                      }`}
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-[#c83e32] text-white font-mono text-xs uppercase tracking-wider hover:bg-[#a93228] transition-colors cursor-pointer"
                    >
                      Submit Reader Note
                    </button>
                    {commentFeedback && (
                      <p className="font-mono text-xs text-[#c59b57]">{commentFeedback}</p>
                    )}
                  </div>
                </form>

                {/* Approved Comments List */}
                <div className="mt-8 divide-y divide-current/12">
                  {approvedComments.length === 0 ? (
                    <p className="font-serif italic text-sm opacity-70 py-4">
                      No approved reader notes on this chapter yet.
                    </p>
                  ) : (
                    approvedComments.map((cmt) => (
                      <div key={cmt.id} className="py-5">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                          <span className="font-semibold">{cmt.authorName}</span>
                          {cmt.authorRole && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="opacity-70">{cmt.authorRole}</span>
                            </>
                          )}
                          <span aria-hidden="true">·</span>
                          <span className="opacity-60">
                            {new Date(cmt.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="font-serif text-sm sm:text-base mt-2 leading-relaxed opacity-90">
                          {cmt.content}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </section>
            </main>

            {/* Asymmetric Margin Rail: Chapter Outline & Related Dossiers */}
            <aside className="lg:col-span-4 space-y-8">
              <div className="lg:sticky lg:top-24 space-y-8">
                {/* Chapter Sections Navigation */}
                <div
                  className={`p-5 border ${
                    isPaperMode
                      ? 'bg-[#eae3d2] border-[#1a1816]/15'
                      : 'bg-[#151413] border-[#ece6da]/12'
                  }`}
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c59b57]">
                    In This Chapter
                  </p>
                  <ol className="mt-3 space-y-2.5">
                    {article.sections.map((sec, index) => (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          className="block font-serif text-sm hover:text-[#c83e32] transition-colors"
                        >
                          <span className="font-mono text-xs opacity-60 mr-2 tabular-case">
                            0{index + 1}.
                          </span>
                          {sec.heading}
                        </a>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-4 pt-3 border-t border-current/12 font-mono text-[11px] opacity-70 tabular-case">
                    Exhibits: {mediaSummary.photos} photo{mediaSummary.photos === 1 ? '' : 's'}
                    {mediaSummary.videos > 0
                      ? ` · ${mediaSummary.videos} video${mediaSummary.videos === 1 ? '' : 's'}`
                      : ''}
                  </div>
                </div>

                {/* Trigger Warning Reminder if accepted */}
                {article.triggerWarning.enabled && (
                  <div
                    className={`p-4 border text-xs ${
                      isPaperMode
                        ? 'bg-[#e6decb] border-[#c83e32]/35 text-[#3b362f]'
                        : 'bg-[#171413] border-[#c83e32]/35 text-[#c8c1b4]'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-mono uppercase tracking-wider text-[#c83e32]">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      Content Advisory
                    </div>
                    <p className="font-serif mt-2 leading-relaxed">
                      {article.triggerWarning.summary}
                    </p>
                  </div>
                )}

                {/* Related Stories with Hover Previews */}
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c59b57] mb-3">
                    Related Investigations
                  </p>
                  <div className="space-y-4">
                    {relatedArticles.map((rel) => (
                      <HoverStoryPreview
                        key={rel.id}
                        article={rel}
                        onSelect={onOpenArticle}
                        variant="card"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      )}
    </div>
  );
};
