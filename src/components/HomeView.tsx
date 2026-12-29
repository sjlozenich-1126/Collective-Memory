import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Film,
  Headphones,
  Pause,
  Play,
  Search,
} from 'lucide-react';
import { ARCHIVE_MEDIA_PATHS } from '../data/seedArticles';
import {
  ActiveRoute,
  ArchiveArticle,
  ArticleCategory,
  HeroSlideshowConfig,
  MemoryBankCollection,
  OralHistoryTape,
} from '../types/archive';
import { ArchivalImage } from './ArchivalImage';
import { resolveEmbedVideoUrl } from './ArticleMediaEmbed';
import { RevealSection } from './RevealSection';

interface HomeViewProps {
  articles: ArchiveArticle[];
  heroSlideshow: HeroSlideshowConfig;
  memoryCollections: MemoryBankCollection[];
  tapes: OralHistoryTape[];
  bookmarkedIds: string[];
  offlineSavedIds: string[];
  onOpenArticle: (articleId: string) => void;
  onNavigate: (route: ActiveRoute) => void;
  onPlayTape: (tapeId: string) => void;
  onToggleBookmark: (articleId: string) => void;
  onToggleOffline: (articleId: string) => void;
}

const CATEGORIES: ('All' | ArticleCategory)[] = [
  'All',
  'Arrest Dossier',
  'Personal Narrative',
  'Extremism & Militias',
  'Institutional Analysis',
  'Housing & Civil',
];

interface StoryEra {
  id: string;
  yearLabel: string;
  title: string;
  context: string;
  image: string;
  imageCaption: string;
  sensitive?: boolean;
  reverse?: boolean;
  articleIds: string[];
  tapeId?: string;
}

const STORY_ERAS: StoryEra[] = [
  {
    id: 'era-2019-2020',
    yearLabel: '2019 — 2020',
    title: 'Before the First Arrest',
    context:
      'A Cesium-137 breach at Harborview, the first U.S. COVID-19 epicenter in King County, $600 million in unemployment fraud, and a 1.6-million-record data breach reshaped everyday life across Washington.',
    image: ARCHIVE_MEDIA_PATHS.covidEmptySeattle,
    imageCaption: 'Downtown Seattle corridors empty out after the February 29, 2020 emergency declaration.',
    articleIds: ['prologue-2019-2020-backdrop', 'prelude-voices-breach-order'],
    tapeId: 'tape-01',
  },
  {
    id: 'era-summer-2020',
    yearLabel: 'May 2020 — Jan 2021',
    title: 'Streets, Militias & Broadcast Framing',
    context:
      'Atomwaffen arrests in Redmond, armed patrols in Omak, nightly vigils around Seattle’s East Precinct, gunfire in Olympia, and six off-duty Seattle police officers attending the January 6 rally.',
    image: ARCHIVE_MEDIA_PATHS.eastPrecinctVigil,
    imageCaption: 'Evening vigil facing the boarded East Precinct facade during summer 2020.',
    reverse: true,
    articleIds: ['extremism-militia-surveillance'],
    tapeId: 'tape-02',
  },
  {
    id: 'era-spring-2021',
    yearLabel: 'Mar — May 2021',
    title: 'First Three Arrests & Harborview',
    context:
      'Within ten weeks of a civil protection order, three separate encounters ended without conviction — yet produced an undocumented hospital transfer, leather restraints, and a surviving paper trail.',
    image: ARCHIVE_MEDIA_PATHS.harborviewCorridor,
    imageCaption: 'Empty hospital corridor study recalling the March 24, 2021 transfer and hold.',
    articleIds: ['arrest-1-case-658931', 'arrest-2-harborview-658959', 'arrest-3-case-660121'],
    tapeId: 'tape-03',
  },
  {
    id: 'era-2021-2022',
    yearLabel: 'Jul 2021 — Mar 2022',
    title: 'Wrong Name, Western State & Overruled Consent',
    context:
      'Stopped downtown without Miranda under another man’s name, diverted to Western State Hospital on a 2017 benefits visit, and arrested again despite a roommate’s explicit statement to officers.',
    image: ARCHIVE_MEDIA_PATHS.downtownIntersection,
    imageCaption: 'Downtown Seattle street corridor following rain near Columbia Street and 4th Avenue.',
    reverse: true,
    articleIds: ['arrest-4-western-state', 'arrest-5-case-664676'],
  },
  {
    id: 'era-2022-2023',
    yearLabel: 'Aug 2022 — May 2023',
    title: 'Ten Months Without a Trial',
    context:
      'A restoration order issued before the hearing turned a wait for a hospital bed into ten months inside King County Jail — ending on time served without trial, plea, or conviction.',
    image: ARCHIVE_MEDIA_PATHS.countyJailExterior,
    imageCaption: 'Brutalist concrete detention exterior at dusk in downtown Seattle.',
    articleIds: ['arrest-6-ten-months-solitary'],
    tapeId: 'tape-04',
  },
  {
    id: 'era-2024-2026',
    yearLabel: '2024 — Jan 2026',
    title: 'Broadcast, Eviction & Quiet Title',
    context:
      'Eight days after a local news interview on housing conditions at the Bush Hotel, eviction filings began. One day after that docket closed, a Quiet Title petition flipped defendant into petitioner.',
    image: ARCHIVE_MEDIA_PATHS.kingCountyCourthouse,
    imageCaption: 'King County Courthouse steps in winter rain — where Case 26-2-01443-4 SEA was filed.',
    reverse: true,
    articleIds: ['eviction-scidpda-bush-hotel', 'quiet-title-2026-reclamation'],
    tapeId: 'tape-05',
  },
];

function resolveHeroEmbedUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  const resolved = resolveEmbedVideoUrl(trimmed);
  if (resolved?.kind === 'iframe') return resolved.src;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return null;
  }
  return null;
}

export const HomeView: React.FC<HomeViewProps> = ({
  articles,
  heroSlideshow,
  memoryCollections,
  tapes,
  bookmarkedIds,
  offlineSavedIds,
  onOpenArticle,
  onNavigate,
  onPlayTape,
  onToggleBookmark,
  onToggleOffline,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ArticleCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [slideIndex, setSlideIndex] = useState(0);
  const [isSlideshowPlaying, setIsSlideshowPlaying] = useState(true);

  const slides = heroSlideshow.slides.length > 0 ? heroSlideshow.slides : [];
  const safeSlideIndex = slides.length > 0 ? slideIndex % slides.length : 0;
  const activeSlide = slides[safeSlideIndex];
  const intervalMs = Math.max(3, heroSlideshow.intervalSeconds || 6) * 1000;
  const embedSrc =
    heroSlideshow.mode === 'embed' && heroSlideshow.embedUrl
      ? resolveHeroEmbedUrl(heroSlideshow.embedUrl)
      : null;

  useEffect(() => {
    if (heroSlideshow.mode === 'embed' || !isSlideshowPlaying || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [heroSlideshow.mode, isSlideshowPlaying, slides.length, intervalMs]);

  const filteredArchive = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === 'All' || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.subtitle.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        (article.caseNumber && article.caseNumber.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [articles, selectedCategory, searchQuery]);

  const scrollToStory = () => {
    const el = document.getElementById('unfolding-story');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#0d0d0c]">
      {/* SECTION 1: FULL-BLEED AUTO-PLAYING CINEMATIC HERO SLIDESHOW (Minimal Copy, Moving Film Feel) */}
      <section
        aria-label="Featured documentary slideshow"
        className="relative w-full h-[84vh] min-h-[540px] max-h-[880px] overflow-hidden bg-[#080807]"
      >
        {embedSrc ? (
          <iframe
            src={embedSrc}
            title="Embedded documentary hero slideshow"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0"
          />
        ) : (
          slides.map((slide, idx) => {
            const isActive = idx === safeSlideIndex;
            const videoMedia = slide.videoUrl ? resolveEmbedVideoUrl(slide.videoUrl) : null;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${
                  isActive ? 'opacity-100 z-[1]' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                {videoMedia?.kind === 'video' ? (
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster={slide.imageUrl}
                    className="w-full h-full object-cover"
                  >
                    <source src={videoMedia.src} />
                  </video>
                ) : (
                  <img
                    key={`${slide.id}-${isActive ? safeSlideIndex : 'idle'}`}
                    src={slide.imageUrl}
                    alt={slide.title}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${
                      isActive && isSlideshowPlaying
                        ? idx % 2 === 0
                          ? 'hero-slide-motion-a'
                          : 'hero-slide-motion-b'
                        : 'scale-[1.03]'
                    }`}
                  />
                )}
              </div>
            );
          })
        )}

        {/* Measured cinema scrims for WCAG AA+ typography legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[2] bg-gradient-to-t from-[#0d0d0c] via-[#0d0d0c]/30 to-[#0d0d0c]/45 pointer-events-none"
        />

        {/* Minimal Hero Title & Actions */}
        <div className="relative z-10 h-full max-w-[1440px] mx-auto px-5 sm:px-10 flex flex-col justify-end pb-14 sm:pb-16">
          <div className="max-w-3xl">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#c59b57]">
              Demopocrisy · 2020–2026
            </p>
            <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.5rem] font-bold uppercase tracking-tight leading-[0.96] text-[#ece6da] mt-3 headline-balance">
              Collective Memory
            </h1>
            <p className="font-serif text-lg sm:text-2xl text-[#e2dcd0] mt-4 max-w-xl leading-snug">
              Where human recall and system recall diverge.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToStory}
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#c83e32] text-[#faf7f2] font-mono text-xs uppercase tracking-widest hover:bg-[#a93228] transition-colors cursor-pointer whitespace-nowrap"
              >
                Unfold the Story
                <ArrowDown className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ view: 'memory-bank' })}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#0d0d0c]/60 backdrop-blur-sm border border-[#ece6da]/30 text-[#ece6da] font-mono text-xs uppercase tracking-widest hover:border-[#c59b57] hover:text-[#c59b57] transition-colors cursor-pointer whitespace-nowrap"
              >
                Memory Bank
              </button>
            </div>
          </div>

          {/* Active Slide Caption + Film Controls */}
          {!embedSrc && activeSlide && (
            <div className="mt-10 pt-5 border-t border-[#ece6da]/15 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#c59b57] tabular-case">
                  {activeSlide.dateLabel} · {activeSlide.title}
                </p>
                <p className="font-serif italic text-sm text-[#d6cfc2] mt-1 truncate max-w-xl">
                  {activeSlide.caption}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0 font-mono text-xs text-[#ece6da]">
                {activeSlide.linkedArticleId && (
                  <button
                    type="button"
                    onClick={() => onOpenArticle(activeSlide.linkedArticleId!)}
                    className="mr-2 hidden md:inline-flex items-center gap-1 text-[11px] uppercase tracking-wider text-[#ece6da] hover:text-[#c59b57] cursor-pointer whitespace-nowrap"
                  >
                    Open Chapter
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}

                <span className="tabular-case text-[#b5aea0] mr-1">
                  {String(safeSlideIndex + 1).padStart(2, '0')} /{' '}
                  {String(slides.length).padStart(2, '0')}
                </span>

                <button
                  type="button"
                  onClick={() => setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length)}
                  aria-label="Previous hero slide"
                  className="p-2 bg-[#0d0d0c]/60 hover:text-[#c59b57] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsSlideshowPlaying((p) => !p)}
                  aria-label={isSlideshowPlaying ? 'Pause hero slideshow' : 'Play hero slideshow'}
                  className="p-2 bg-[#0d0d0c]/60 hover:text-[#c59b57] transition-colors cursor-pointer"
                >
                  {isSlideshowPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setSlideIndex((prev) => (prev + 1) % slides.length)}
                  aria-label="Next hero slide"
                  className="p-2 bg-[#0d0d0c]/60 hover:text-[#c59b57] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Thin Bottom Auto-Advance Film Progress Segments */}
        {!embedSrc && slides.length > 1 && (
          <div className="absolute inset-x-0 bottom-0 z-20 flex h-1 bg-[#ece6da]/12">
            {slides.map((s, idx) => (
              <button
                key={`prog-${s.id}`}
                type="button"
                onClick={() => setSlideIndex(idx)}
                aria-label={`Jump to slide ${idx + 1}: ${s.title}`}
                className="flex-1 h-full relative overflow-hidden cursor-pointer"
              >
                {idx < safeSlideIndex && <span className="absolute inset-0 bg-[#c83e32]" />}
                {idx === safeSlideIndex && (
                  <span
                    key={`fill-${safeSlideIndex}-${isSlideshowPlaying ? 'play' : 'pause'}`}
                    style={
                      isSlideshowPlaying
                        ? { animationDuration: `${intervalMs}ms` }
                        : { transform: 'scaleX(0.35)' }
                    }
                    className={`absolute inset-0 bg-[#c83e32] ${
                      isSlideshowPlaying ? 'slide-progress-fill' : ''
                    }`}
                  />
                )}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* SECTION 2: QUIET FULL-WIDTH OPENING FACTS + YEAR JUMP RAIL */}
      <section className="border-b border-[#ece6da]/10 bg-[#100f0e]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <p className="font-display text-3xl sm:text-4xl font-bold text-[#ece6da] tabular-case">
              9 Cases
            </p>
            <p className="font-mono text-[11px] text-[#9c9588] mt-1">Criminal &amp; Civil Dockets</p>
          </div>
          <div>
            <p className="font-display text-3xl sm:text-4xl font-bold text-[#ece6da] tabular-case">
              10 Mos.
            </p>
            <p className="font-mono text-[11px] text-[#9c9588] mt-1">Pretrial Jail Without Trial</p>
          </div>
          <div>
            <p className="font-display text-3xl sm:text-4xl font-bold text-[#ece6da] tabular-case">
              1.6M
            </p>
            <p className="font-mono text-[11px] text-[#9c9588] mt-1">Accellion Breach Victims</p>
          </div>
          <div>
            <p className="font-display text-3xl sm:text-4xl font-bold text-[#c59b57] tabular-case">
              Jan 2027
            </p>
            <p className="font-mono text-[11px] text-[#9c9588] mt-1">Quiet Title Trial Date</p>
          </div>
        </div>
      </section>

      {/* SECTION 3: FULL-WIDTH SCROLL-UNFOLDING CHRONOLOGICAL STORY & INTEGRATED TIMELINE */}
      <section id="unfolding-story" className="scroll-mt-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 pt-20 pb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#ece6da]/10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#c59b57]">
              Integrated Timeline · 2019–2026
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#ece6da] mt-2 headline-balance">
              The Story Unfolds
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-[#9c9588]">
            {STORY_ERAS.map((era) => (
              <a
                key={`jump-${era.id}`}
                href={`#${era.id}`}
                className="hover:text-[#c59b57] transition-colors whitespace-nowrap"
              >
                {era.yearLabel.split(' ')[0]}
              </a>
            ))}
          </div>
        </div>

        {/* Full-Width Alternating Visual & Text Unfolding Chapters */}
        <div className="divide-y divide-[#ece6da]/10">
          {STORY_ERAS.map((era) => {
            const eraArticles = era.articleIds
              .map((id) => articles.find((a) => a.id === id))
              .filter((a): a is ArchiveArticle => Boolean(a));
            const matchingTape = era.tapeId ? tapes.find((t) => t.id === era.tapeId) : undefined;

            return (
              <article
                key={era.id}
                id={era.id}
                className="scroll-mt-20 py-16 sm:py-24 lg:py-28"
              >
                <div className="max-w-[1440px] mx-auto px-5 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                  {/* Frameless Full-Width Documentary Photograph */}
                  <RevealSection
                    className={`lg:col-span-7 ${era.reverse ? 'lg:order-2' : ''}`}
                  >
                    <ArchivalImage
                      src={era.image}
                      alt={era.title}
                      caption={era.imageCaption}
                      sensitive={era.sensitive}
                      aspectClass="aspect-[16/10]"
                    />
                  </RevealSection>

                  {/* Unfolding Date, Context & Story Links */}
                  <RevealSection
                    delayMs={120}
                    className={`lg:col-span-5 ${era.reverse ? 'lg:order-1' : ''} space-y-6`}
                  >
                    <div>
                      <p className="font-display text-3xl sm:text-4xl font-bold text-[#c83e32] tabular-case tracking-tight">
                        {era.yearLabel}
                      </p>
                      <h3 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight text-[#ece6da] mt-2 leading-[1.06] headline-balance">
                        {era.title}
                      </h3>
                      <p className="font-serif text-base sm:text-lg text-[#c8c1b4] mt-4 leading-relaxed">
                        {era.context}
                      </p>
                    </div>

                    {/* Linked Essays / Dossiers for this Era */}
                    <div className="pt-4 border-t border-[#ece6da]/12 divide-y divide-[#ece6da]/10">
                      {eraArticles.map((art) => (
                        <div key={art.id} className="py-4 first:pt-2">
                          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#9c9588] tabular-case">
                            <span className="text-[#c59b57]">{art.chapterIndex}</span>
                            {art.caseNumber && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>Case {art.caseNumber}</span>
                              </>
                            )}
                            <span aria-hidden="true">·</span>
                            <span>{art.dateLabel}</span>
                          </div>

                          <button
                            type="button"
                            onClick={() => onOpenArticle(art.id)}
                            className="group mt-1 text-left cursor-pointer block"
                          >
                            <h4 className="font-display text-lg sm:text-xl font-bold text-[#ece6da] group-hover:text-[#c59b57] transition-colors leading-snug">
                              {art.title}
                            </h4>
                            <p className="font-serif text-sm text-[#9c9588] mt-1 line-clamp-2 leading-relaxed">
                              {art.excerpt}
                            </p>
                            <span className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#ece6da] group-hover:text-[#c83e32] transition-colors">
                              Read Essay
                              <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          </button>
                        </div>
                      ))}
                    </div>

                    {matchingTape && (
                      <button
                        type="button"
                        onClick={() => onPlayTape(matchingTape.id)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#c59b57]/45 text-[#c59b57] font-mono text-xs uppercase tracking-wider hover:bg-[#c59b57] hover:text-[#141312] transition-colors cursor-pointer"
                      >
                        <Headphones className="w-4 h-4" />
                        Listen · {matchingTape.tapeCode}
                      </button>
                    )}
                  </RevealSection>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: FULL-WIDTH PAPER INTERLUDE — CORE THESIS */}
      <section className="bg-[#eae3d2] text-[#1a1816]">
        <RevealSection className="max-w-5xl mx-auto px-5 sm:px-10 py-20 lg:py-28 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#7a2a22]">
            The Core Divergence
          </p>
          <blockquote className="font-serif italic text-2xl sm:text-4xl leading-snug text-[#1a1816] mt-6 headline-balance">
            “Systems don’t forget data. They forget relationships. They forget context. They forget
            meaning. When the human evolves and the archive stays frozen, that gap becomes a site of
            harm.”
          </blockquote>
          <p className="font-mono text-xs text-[#575148] mt-7">
            Three-Tier Memory Model · Subject · System · Media
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate({ view: 'framework' })}
              className="px-6 py-3 bg-[#1a1816] text-[#eae3d2] font-mono text-xs uppercase tracking-widest hover:bg-[#312d28] transition-colors cursor-pointer"
            >
              Inspect 9-Case Divergence Matrix
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ view: 'timeline' })}
              className="px-6 py-3 border border-[#1a1816]/35 text-[#1a1816] font-mono text-xs uppercase tracking-widest hover:bg-[#1a1816]/8 transition-colors cursor-pointer"
            >
              Dual-Track Data Timeline
            </button>
          </div>
        </RevealSection>
      </section>

      {/* SECTION 5: FRAMELESS VISUAL MEMORY BANK PREVIEW */}
      {memoryCollections.length > 0 && (
        <section className="py-20 sm:py-24 border-b border-[#ece6da]/10">
          <RevealSection className="max-w-[1440px] mx-auto px-5 sm:px-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#c59b57]">
                  Visual Collections
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#ece6da] mt-1.5">
                  Memory Bank
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onNavigate({ view: 'memory-bank' })}
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#c59b57] hover:text-[#ece6da] transition-colors cursor-pointer whitespace-nowrap"
              >
                Explore All Collections
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {memoryCollections.slice(0, 3).map((col) => (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => onNavigate({ view: 'memory-bank', collectionId: col.id })}
                  className="group text-left cursor-pointer block focus-visible:outline-2 focus-visible:outline-[#c83e32]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#121110]">
                    <img
                      src={col.coverImage}
                      alt={col.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${
                        col.coverSensitive ? 'blur-xl brightness-60' : ''
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#c59b57] tabular-case">
                        {col.topic} · {col.dateRange}
                      </p>
                      <h3 className="font-display text-xl sm:text-2xl font-bold uppercase text-[#ece6da] mt-1 group-hover:text-white transition-colors">
                        {col.title}
                      </h3>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </RevealSection>
        </section>
      )}

      {/* SECTION 6: SEARCHABLE COMPLETE DOSSIER INDEX */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-20 lg:py-24">
        <RevealSection>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#ece6da]/12">
            <div>
              <p className="font-mono text-xs text-[#c59b57] uppercase tracking-[0.14em]">
                Complete Dossier Index
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#ece6da] mt-1.5">
                Choose Any Chapter
              </h2>
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-[#847d70] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search case number, event, keyword..."
                aria-label="Search archive articles"
                className="w-full pl-10 pr-4 py-2.5 bg-[#151413] border border-[#ece6da]/18 text-sm font-serif text-[#ece6da] placeholder:text-[#847d70] focus:outline-none focus:border-[#c59b57]"
              />
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter archive by category"
            className="flex flex-wrap items-center gap-2 py-5 border-b border-[#ece6da]/12"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs font-mono tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#ece6da] text-[#141312] font-medium'
                      : 'text-[#b5aea0] hover:text-[#ece6da]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {filteredArchive.length === 0 ? (
            <div className="py-16 text-center border-b border-[#ece6da]/12">
              <p className="font-display text-xl uppercase text-[#ece6da]">
                No matching dossiers found
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-4 px-4 py-2 font-mono text-xs uppercase tracking-wider border border-[#ece6da]/25 text-[#ece6da] hover:border-[#c59b57] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#ece6da]/12">
              {filteredArchive.map((article) => {
                const isBookmarked = bookmarkedIds.includes(article.id);
                const isOffline = offlineSavedIds.includes(article.id);
                return (
                  <article
                    key={article.id}
                    className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start group"
                  >
                    <div className="lg:col-span-3 font-mono text-xs text-[#9c9588] tabular-case space-y-1">
                      <p className="text-[#c59b57] font-medium">{article.chapterIndex}</p>
                      <p>{article.dateLabel}</p>
                      {article.caseNumber && (
                        <p className="text-[#d6cfc2]">Case {article.caseNumber}</p>
                      )}
                      <p className="text-[#847d70]">{article.category}</p>
                    </div>

                    <div className="lg:col-span-7">
                      <button
                        type="button"
                        onClick={() => onOpenArticle(article.id)}
                        className="text-left cursor-pointer group/title focus-visible:outline-2 focus-visible:outline-[#c83e32]"
                      >
                        <h3 className="font-display text-2xl font-bold text-[#ece6da] group-hover/title:text-[#c59b57] transition-colors leading-snug headline-balance">
                          {article.title}
                        </h3>
                      </button>

                      <p className="font-serif text-base text-[#b5aea0] mt-2.5 leading-relaxed">
                        {article.excerpt}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[#847d70] tabular-case">
                        <span>{article.readMinutes} min read</span>
                        {article.coverVideoUrl && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 text-[#c59b57]">
                              <Film className="w-3 h-3" />
                              Video Reel
                            </span>
                          </>
                        )}
                        {article.triggerWarning.enabled && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 text-[#c83e32]">
                              <AlertTriangle className="w-3 h-3" />
                              Content Advisory: {article.triggerWarning.topics[0]}
                            </span>
                          </>
                        )}
                        {isOffline && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#c59b57]">Cached Offline</span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-end justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenArticle(article.id)}
                        className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#ece6da] hover:text-[#c83e32] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Read Chapter
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onToggleBookmark(article.id)}
                          aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark chapter'}
                          className="p-2 text-[#b5aea0] hover:text-[#ece6da] transition-colors cursor-pointer"
                        >
                          {isBookmarked ? (
                            <BookmarkCheck className="w-4 h-4 text-[#c59b57]" />
                          ) : (
                            <Bookmark className="w-4 h-4" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleOffline(article.id)}
                          aria-label={
                            isOffline ? 'Remove from offline cache' : 'Save for offline reading'
                          }
                          className="p-2 text-[#b5aea0] hover:text-[#ece6da] transition-colors cursor-pointer"
                        >
                          {isOffline ? (
                            <Check className="w-4 h-4 text-[#c59b57]" />
                          ) : (
                            <Download className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </RevealSection>
      </section>
    </div>
  );
};
