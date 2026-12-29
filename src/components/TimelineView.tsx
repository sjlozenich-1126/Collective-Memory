import React, { useMemo, useState } from 'react';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import { SEED_TIMELINE } from '../data/seedFramework';
import { TimelineEntry } from '../types/archive';
import { RevealSection } from './RevealSection';

interface TimelineViewProps {
  onOpenArticle: (articleId: string) => void;
}

const TRACK_FILTERS: { id: 'all' | 'public' | 'personal'; label: string }[] = [
  { id: 'all', label: 'Dual Track (All)' },
  { id: 'public', label: 'Public & Institutional' },
  { id: 'personal', label: 'Personal & Legal Sequence' },
];

const THEME_FILTERS: ('All' | TimelineEntry['theme'])[] = [
  'All',
  'Institutional Strain',
  'Extremism & Militias',
  'Arrests & Detention',
  'Housing & Civil',
];

export const TimelineView: React.FC<TimelineViewProps> = ({ onOpenArticle }) => {
  const [trackFilter, setTrackFilter] = useState<'all' | 'public' | 'personal'>('all');
  const [themeFilter, setThemeFilter] = useState<'All' | TimelineEntry['theme']>('All');

  const filteredEntries = useMemo(() => {
    return SEED_TIMELINE.filter((item) => {
      const trackOk = trackFilter === 'all' || item.track === trackFilter;
      const themeOk = themeFilter === 'All' || item.theme === themeFilter;
      return trackOk && themeOk;
    });
  }, [trackFilter, themeFilter]);

  return (
    <div className="archival-grain min-h-screen">
      {/* Header */}
      <section className="border-b border-[#ece6da]/12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-18">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#c59b57]">
            Chronological Spine · 2019–2026
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-[#ece6da] mt-3 max-w-4xl headline-balance">
            Parallel Tracks: Public Ruptures Leading Into Six Arrests and Reclamation
          </h1>
          <p className="font-serif text-lg text-[#b5aea0] mt-4 max-w-2xl leading-relaxed">
            Personal arrests, hospital holds, and civil eviction proceedings did not happen in a
            vacuum. Trace how regional radiological remediation, pandemic fraud, extremist networks,
            and surveillance overlapped chronologically with the personal record.
          </p>

          {/* Filter Toolbar */}
          <div className="mt-8 pt-6 border-t border-[#ece6da]/12 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter timeline track">
              {TRACK_FILTERS.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={trackFilter === t.id}
                  type="button"
                  onClick={() => setTrackFilter(t.id)}
                  className={`px-3.5 py-2 font-mono text-xs tracking-wide transition-colors whitespace-nowrap cursor-pointer ${
                    trackFilter === t.id
                      ? 'bg-[#c83e32] text-white font-medium'
                      : 'bg-[#151413] text-[#b5aea0] border border-[#ece6da]/14 hover:text-[#ece6da]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter timeline theme">
              {THEME_FILTERS.map((theme) => (
                <button
                  key={theme}
                  role="tab"
                  aria-selected={themeFilter === theme}
                  type="button"
                  onClick={() => setThemeFilter(theme)}
                  className={`px-3 py-1.5 font-mono text-[11px] tracking-wide transition-colors whitespace-nowrap cursor-pointer ${
                    themeFilter === theme
                      ? 'bg-[#ece6da] text-[#141312] font-medium'
                      : 'bg-[#151413] text-[#9c9588] border border-[#ece6da]/12 hover:text-[#ece6da]'
                  }`}
                >
                  {theme}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dual-Track Legend & Chronological Spine */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="hidden lg:grid lg:grid-cols-12 gap-8 pb-5 mb-8 border-b border-[#ece6da]/12 font-mono text-xs uppercase tracking-[0.14em]">
          <div className="lg:col-span-2 text-[#847d70]">Date / Case</div>
          <div className="lg:col-span-5 text-[#c59b57]">Public &amp; Institutional Track</div>
          <div className="lg:col-span-5 text-[#c83e32]">Personal &amp; Legal Sequence</div>
        </div>

        {filteredEntries.length === 0 ? (
          <div className="py-16 text-center border border-[#ece6da]/12 bg-[#151413]">
            <p className="font-display text-xl uppercase text-[#ece6da]">No matching events</p>
            <p className="font-serif text-sm text-[#9c9588] mt-2">
              Adjust your track or theme filters to inspect the full 2019–2026 chronology.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredEntries.map((entry) => {
              const isPublic = entry.track === 'public';
              return (
                <RevealSection key={entry.id}>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
                    {/* Date & Case Column */}
                    <div className="lg:col-span-2 pt-1 font-mono text-xs tabular-case">
                      <p className="text-[#ece6da] font-semibold">{entry.date}</p>
                      {entry.caseNumber && (
                        <p className="text-[#c83e32] mt-1">Case {entry.caseNumber}</p>
                      )}
                      <p className="text-[#847d70] mt-1">{entry.theme}</p>
                    </div>

                    {/* Public Track Slot */}
                    <div className="lg:col-span-5">
                      {isPublic ? (
                        <div className="p-5 sm:p-6 bg-[#151413] border border-[#ece6da]/14 hover:border-[#c59b57]/50 transition-colors">
                          <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#c59b57]">
                            <span>Public &amp; Regional Record</span>
                            {entry.sensitive && (
                              <span className="inline-flex items-center gap-1 text-[#c83e32]">
                                <AlertTriangle className="w-3 h-3" />
                                Advisory
                              </span>
                            )}
                          </div>
                          <h2 className="font-display text-xl font-bold text-[#ece6da] mt-2 leading-snug">
                            {entry.title}
                          </h2>
                          <p className="font-serif text-sm text-[#b5aea0] mt-2.5 leading-relaxed">
                            {entry.summary}
                          </p>
                          {entry.linkedArticleId && (
                            <button
                              type="button"
                              onClick={() => onOpenArticle(entry.linkedArticleId!)}
                              className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#ece6da] hover:text-[#c59b57] transition-colors cursor-pointer"
                            >
                              Open Investigation
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      ) : (
                        <div className="hidden lg:block h-px bg-[#ece6da]/8 mt-7" aria-hidden="true" />
                      )}
                    </div>

                    {/* Personal & Legal Track Slot */}
                    <div className="lg:col-span-5">
                      {!isPublic ? (
                        <div className="p-5 sm:p-6 bg-[#191615] border border-[#c83e32]/30 hover:border-[#c83e32]/70 transition-colors">
                          <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#c83e32]">
                            <span>Personal &amp; Judicial Record</span>
                            {entry.sensitive && (
                              <span className="inline-flex items-center gap-1">
                                <AlertTriangle className="w-3 h-3" />
                                Heavy Subject Matter
                              </span>
                            )}
                          </div>
                          <h2 className="font-display text-xl font-bold text-[#ece6da] mt-2 leading-snug">
                            {entry.title}
                          </h2>
                          <p className="font-serif text-sm text-[#c8c1b4] mt-2.5 leading-relaxed">
                            {entry.summary}
                          </p>
                          {entry.linkedArticleId && (
                            <button
                              type="button"
                              onClick={() => onOpenArticle(entry.linkedArticleId!)}
                              className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#ece6da] hover:text-[#c83e32] transition-colors cursor-pointer"
                            >
                              Read Full Dossier
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      ) : (
                        <div className="hidden lg:block h-px bg-[#ece6da]/8 mt-7" aria-hidden="true" />
                      )}
                    </div>
                  </div>
                </RevealSection>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
