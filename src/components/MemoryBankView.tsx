import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  Film,
  Pause,
  Play,
} from 'lucide-react';
import {
  MemoryBankCollection,
  MemoryBankItem,
  MemoryBankTopic,
} from '../types/archive';
import { ArchivalImage } from './ArchivalImage';
import { resolveEmbedVideoUrl } from './ArticleMediaEmbed';
import { RevealSection } from './RevealSection';

interface MemoryBankViewProps {
  collections: MemoryBankCollection[];
  activeCollectionId?: string;
  onSelectCollection: (collectionId?: string) => void;
  onOpenArticle: (articleId: string) => void;
}

const TOPICS: ('All' | MemoryBankTopic)[] = [
  'All',
  'COVID-19',
  'BLM & CHOP',
  'Extremism',
  'Media & Propaganda',
  'Housing & Courts',
  'Personal Archive',
];

const InlineMemorySlideshow: React.FC<{ item: MemoryBankItem }> = ({ item }) => {
  const slides = item.slides || [];
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [playing, slides.length]);

  if (slides.length === 0) return null;
  const current = slides[index % slides.length];

  return (
    <RevealSection className="w-full max-w-[1400px] mx-auto px-5 sm:px-8">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#c59b57]">
            Slideshow Sequence{item.dateLabel ? ` · ${item.dateLabel}` : ''}
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#ece6da] mt-1">
            {item.title}
          </h3>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-[#b5aea0]">
          <span className="tabular-case mr-2">
            {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev - 1 + slides.length) % slides.length)}
            aria-label="Previous slide"
            className="p-2 text-[#ece6da] hover:text-[#c59b57] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
            className="p-2 text-[#ece6da] hover:text-[#c59b57] cursor-pointer"
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev + 1) % slides.length)}
            aria-label="Next slide"
            className="p-2 text-[#ece6da] hover:text-[#c59b57] cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#100f0e]">
        {slides.map((slide, idx) => (
          <img
            key={`${item.id}-slide-${idx}`}
            src={slide.url}
            alt={slide.caption}
            referrerPolicy="no-referrer"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              idx === index ? 'opacity-100 hero-slide-motion-a' : 'opacity-0 pointer-events-none'
            }`}
          />
        ))}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent pointer-events-none" />
        <p className="absolute bottom-5 left-5 right-5 font-serif italic text-sm sm:text-base text-[#ece6da] max-w-3xl">
          {current.caption}
        </p>

        {/* Minimal thin slide progress rail */}
        <div className="absolute inset-x-0 bottom-0 h-0.5 bg-[#ece6da]/15 flex gap-1">
          {slides.map((_, idx) => (
            <button
              key={`bar-${idx}`}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Jump to slide ${idx + 1}`}
              className={`flex-1 h-full transition-colors cursor-pointer ${
                idx <= index ? 'bg-[#c83e32]' : 'bg-transparent'
              }`}
            />
          ))}
        </div>
      </div>
    </RevealSection>
  );
};

const CollectionCoverCard: React.FC<{
  collection: MemoryBankCollection;
  featured?: boolean;
  onOpen: () => void;
}> = ({ collection, featured = false, onOpen }) => {
  const [revealed, setRevealed] = useState(!collection.coverSensitive);

  return (
    <article className={`group ${featured ? 'md:col-span-2' : ''}`}>
      <button
        type="button"
        onClick={onOpen}
        className="w-full text-left block cursor-pointer focus-visible:outline-2 focus-visible:outline-[#c83e32]"
      >
        <div
          className={`relative w-full overflow-hidden bg-[#121110] ${
            featured ? 'aspect-[21/9] min-h-[280px]' : 'aspect-[16/10]'
          }`}
        >
          <img
            src={collection.coverImage}
            alt={collection.title}
            referrerPolicy="no-referrer"
            loading="lazy"
            className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
              !revealed ? 'blur-2xl scale-105 brightness-50' : ''
            }`}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

          {collection.coverSensitive && !revealed && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10 bg-black/55">
              <AlertTriangle className="w-5 h-5 text-[#c83e32] mb-2" />
              <p className="font-mono text-xs uppercase tracking-wider text-[#ece6da]">
                Sensitive Visual Collection
              </p>
              <span
                role="button"
                tabIndex={0}
                onClick={(e) => {
                  e.stopPropagation();
                  setRevealed(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.stopPropagation();
                    e.preventDefault();
                    setRevealed(true);
                  }
                }}
                className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#ece6da] text-[#141312] font-mono text-[11px] uppercase tracking-wider hover:bg-white cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                Preview Cover
              </span>
            </div>
          )}

          {/* Frameless overlay typography sitting smoothly on the scrim */}
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#c59b57] tabular-case">
              <span>{collection.topic}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#d6cfc2]">{collection.dateRange}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#d6cfc2]">
                {collection.items.length} {collection.items.length === 1 ? 'item' : 'items'}
              </span>
              {collection.coverType === 'video' && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-[#ece6da]">
                    <Film className="w-3 h-3" />
                    Video Cover
                  </span>
                </>
              )}
            </div>

            <h2
              className={`font-display font-bold uppercase tracking-tight text-[#ece6da] mt-2 leading-[1.04] headline-balance group-hover:text-white transition-colors ${
                featured ? 'text-3xl sm:text-5xl' : 'text-2xl sm:text-3xl'
              }`}
            >
              {collection.title}
            </h2>

            <p className="font-serif text-sm sm:text-base text-[#d1cbc0] mt-2.5 max-w-2xl line-clamp-2 leading-relaxed">
              {collection.shortDescription}
            </p>
          </div>
        </div>
      </button>
    </article>
  );
};

export const MemoryBankView: React.FC<MemoryBankViewProps> = ({
  collections,
  activeCollectionId,
  onSelectCollection,
  onOpenArticle,
}) => {
  const [selectedTopic, setSelectedTopic] = useState<'All' | MemoryBankTopic>('All');

  const activeCollection = useMemo(
    () =>
      activeCollectionId
        ? collections.find((c) => c.id === activeCollectionId)
        : undefined,
    [collections, activeCollectionId]
  );

  const filteredCollections = useMemo(() => {
    if (selectedTopic === 'All') return collections;
    return collections.filter((c) => c.topic === selectedTopic);
  }, [collections, selectedTopic]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeCollectionId]);

  // FULL-PAGE IMMERSIVE COLLECTION VIEWER
  if (activeCollection) {
    const currentIdx = collections.findIndex((c) => c.id === activeCollection.id);
    const prevCollection = currentIdx > 0 ? collections[currentIdx - 1] : undefined;
    const nextCollection =
      currentIdx >= 0 && currentIdx < collections.length - 1
        ? collections[currentIdx + 1]
        : undefined;
    const coverVideo =
      activeCollection.coverType === 'video' && activeCollection.coverVideoUrl
        ? resolveEmbedVideoUrl(activeCollection.coverVideoUrl)
        : null;

    return (
      <div className="bg-[#0d0d0c] min-h-screen">
        {/* Full-Bleed Frameless Collection Hero */}
        <section className="relative min-h-[72vh] w-full flex items-end overflow-hidden bg-[#0a0a09]">
          {coverVideo?.kind === 'video' ? (
            <video
              autoPlay
              muted
              loop
              playsInline
              poster={activeCollection.coverImage}
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src={coverVideo.src} />
            </video>
          ) : coverVideo?.kind === 'iframe' ? (
            <div className="absolute inset-0 bg-[#0a0a09]">
              <iframe
                src={coverVideo.src}
                title={activeCollection.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          ) : (
            <img
              src={activeCollection.coverImage}
              alt={activeCollection.title}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover hero-slide-motion-a"
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0c] via-[#0d0d0c]/45 to-black/30 pointer-events-none" />

          {/* Top back button floating cleanly */}
          <div className="absolute top-6 left-5 sm:left-8 z-10">
            <button
              type="button"
              onClick={() => onSelectCollection(undefined)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#0d0d0c]/75 backdrop-blur-sm text-[#ece6da] font-mono text-xs uppercase tracking-wider hover:text-[#c59b57] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              All Collections
            </button>
          </div>

          <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 pb-12 sm:pb-16 pt-28">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#c59b57] tabular-case">
              Memory Bank · {activeCollection.topic} · {activeCollection.dateRange}
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-[#ece6da] mt-3 leading-[1.02] max-w-4xl headline-balance">
              {activeCollection.title}
            </h1>
            <p className="font-serif text-lg sm:text-xl text-[#d6cfc2] mt-5 max-w-3xl leading-relaxed">
              {activeCollection.narrativeIntro}
            </p>

            {activeCollection.linkedArticleId && (
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onOpenArticle(activeCollection.linkedArticleId!)}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#c83e32] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#a93228] transition-colors cursor-pointer"
                >
                  Read Related Investigation
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Scrollable Immersive Collection Sequence */}
        <div className="py-16 sm:py-24 space-y-20 sm:space-y-28">
          {activeCollection.items.length === 0 ? (
            <div className="max-w-3xl mx-auto px-5 text-center py-12">
              <p className="font-serif italic text-[#9c9588]">
                No items have been added to this collection yet. Open the Editorial Desk to curate
                images, videos, slideshows, and narrative reflections.
              </p>
            </div>
          ) : (
            activeCollection.items.map((item) => {
              if (item.type === 'slideshow') {
                return <InlineMemorySlideshow key={item.id} item={item} />;
              }

              if (item.type === 'narrative') {
                return (
                  <RevealSection
                    key={item.id}
                    className="max-w-3xl mx-auto px-5 sm:px-8 space-y-6"
                  >
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#c59b57]">
                      {item.dateLabel || 'Archival Note'}
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#ece6da] headline-balance">
                      {item.title}
                    </h2>
                    {item.body && (
                      <p className="font-serif text-lg sm:text-xl text-[#d1cbc0] leading-[1.8]">
                        {item.body}
                      </p>
                    )}
                    {item.pullQuote && (
                      <blockquote className="py-7 border-y border-[#ece6da]/14 font-serif italic text-2xl sm:text-3xl text-[#ece6da] leading-snug">
                        “{item.pullQuote}”
                      </blockquote>
                    )}
                  </RevealSection>
                );
              }

              if (item.type === 'video' && item.url) {
                const resolved = resolveEmbedVideoUrl(item.url);
                return (
                  <RevealSection
                    key={item.id}
                    className="w-full max-w-[1400px] mx-auto px-5 sm:px-8"
                  >
                    <div className="mb-4">
                      <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#c59b57]">
                        Video Exhibit{item.dateLabel ? ` · ${item.dateLabel}` : ''}
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#ece6da] mt-1">
                        {item.title}
                      </h3>
                    </div>
                    <div className="aspect-video w-full bg-[#090908] overflow-hidden">
                      {resolved?.kind === 'iframe' ? (
                        <iframe
                          src={resolved.src}
                          title={item.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full border-0"
                        />
                      ) : resolved?.kind === 'video' ? (
                        <video
                          controls
                          preload="metadata"
                          poster={item.posterUrl || undefined}
                          className="w-full h-full object-contain bg-black"
                        >
                          <source src={resolved.src} />
                        </video>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center font-mono text-xs text-[#847d70]">
                          Video URL unavailable
                        </div>
                      )}
                    </div>
                    {item.caption && (
                      <p className="mt-3 font-serif italic text-sm text-[#9c9588] max-w-3xl">
                        {item.caption}
                      </p>
                    )}
                  </RevealSection>
                );
              }

              return (
                <RevealSection
                  key={item.id}
                  className="w-full max-w-[1400px] mx-auto px-5 sm:px-8"
                >
                  <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#ece6da]">
                      {item.title}
                    </h3>
                    <span className="font-mono text-xs text-[#9c9588] tabular-case">
                      {[item.source, item.dateLabel].filter(Boolean).join(' · ')}
                    </span>
                  </div>
                  <ArchivalImage
                    src={item.url || activeCollection.coverImage}
                    alt={item.title}
                    caption={item.caption}
                    sensitive={item.sensitive}
                    aspectClass="aspect-[16/9]"
                  />
                </RevealSection>
              );
            })
          )}
        </div>

        {/* Previous / Next Collection Footer Navigation */}
        <section className="border-t border-[#ece6da]/12 bg-[#11100f]">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              {prevCollection && (
                <button
                  type="button"
                  onClick={() => onSelectCollection(prevCollection.id)}
                  className="text-left group cursor-pointer"
                >
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#9c9588] flex items-center gap-1.5">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Previous Collection
                  </p>
                  <p className="font-display text-2xl font-bold uppercase text-[#ece6da] group-hover:text-[#c59b57] transition-colors mt-1.5">
                    {prevCollection.title}
                  </p>
                </button>
              )}
            </div>
            <div className="sm:text-right">
              {nextCollection && (
                <button
                  type="button"
                  onClick={() => onSelectCollection(nextCollection.id)}
                  className="sm:ml-auto text-left sm:text-right group cursor-pointer block"
                >
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#9c9588] inline-flex items-center gap-1.5">
                    Next Collection
                    <ArrowRight className="w-3.5 h-3.5" />
                  </p>
                  <p className="font-display text-2xl font-bold uppercase text-[#ece6da] group-hover:text-[#c59b57] transition-colors mt-1.5">
                    {nextCollection.title}
                  </p>
                </button>
              )}
            </div>
          </div>
        </section>
      </div>
    );
  }

  // COLLECTIONS GALLERY INDEX
  return (
    <div className="bg-[#0d0d0c] min-h-screen">
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 pt-14 pb-10">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#c59b57]">
          Visual Archive · 2020–2026
        </p>
        <h1 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-[#ece6da] mt-3 leading-[1.02]">
          Memory Bank
        </h1>
        <p className="font-serif text-lg sm:text-xl text-[#b5aea0] mt-4 max-w-2xl leading-relaxed">
          Curated collections of documentary imagery, broadcast framing, videos, slideshows, and
          narrative fragments organized around the events that shaped collective recall.
        </p>

        {/* Functional Topic Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter Memory Bank by topic"
          className="mt-10 pt-5 border-t border-[#ece6da]/12 flex flex-wrap items-center gap-2"
        >
          {TOPICS.map((topic) => {
            const active = selectedTopic === topic;
            return (
              <button
                key={topic}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={`px-3.5 py-2 font-mono text-xs tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#ece6da] text-[#141312] font-medium'
                    : 'text-[#9c9588] hover:text-[#ece6da]'
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 pb-24">
        {filteredCollections.length === 0 ? (
          <div className="py-20 text-center border-t border-[#ece6da]/12">
            <p className="font-display text-2xl uppercase text-[#ece6da]">
              No collections in this topic yet
            </p>
            <p className="font-serif text-sm text-[#9c9588] mt-2">
              Switch topics or curate a new collection inside the Editorial Desk.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {filteredCollections.map((collection, idx) => (
              <CollectionCoverCard
                key={collection.id}
                collection={collection}
                featured={selectedTopic === 'All' && idx === 0}
                onOpen={() => onSelectCollection(collection.id)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
