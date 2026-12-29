import React, { useState } from 'react';
import { ArrowUpRight, AlertTriangle } from 'lucide-react';
import { ArchiveArticle } from '../types/archive';

interface HoverStoryPreviewProps {
  article: ArchiveArticle;
  onSelect: (articleId: string) => void;
  variant?: 'inline' | 'card';
}

export const HoverStoryPreview: React.FC<HoverStoryPreviewProps> = ({
  article,
  onSelect,
  variant = 'card',
}) => {
  const [hovered, setHovered] = useState(false);

  if (variant === 'inline') {
    return (
      <span
        className="relative inline-block"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <button
          type="button"
          onClick={() => onSelect(article.id)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
          className="inline-flex items-center gap-1 font-serif underline decoration-[#c83e32]/70 underline-offset-4 hover:text-[#c59b57] transition-colors cursor-pointer text-left"
        >
          <span>{article.title}</span>
          <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#c83e32]" />
        </button>

        {hovered && (
          <div
            role="tooltip"
            className="hidden lg:block absolute left-0 bottom-full mb-3 w-80 p-4 bg-[#181715] border border-[#ece6da]/20 shadow-2xl z-30 pointer-events-none"
          >
            <p className="font-mono text-[11px] text-[#c59b57] tracking-wide">
              {article.chapterIndex}
              {article.caseNumber ? ` · Case ${article.caseNumber}` : ''}
            </p>
            <p className="font-display text-base text-[#ece6da] mt-1 leading-snug">
              {article.title}
            </p>
            <p className="font-serif text-xs text-[#b5aea0] mt-2 leading-relaxed line-clamp-3">
              {article.excerpt}
            </p>
            <div className="mt-3 pt-2.5 border-t border-[#ece6da]/10 font-mono text-[11px] text-[#847d70]">
              System Label: <span className="text-[#d6cfc2]">{article.divergence.systemRecall.slice(0, 72)}...</span>
            </div>
          </div>
        )}
      </span>
    );
  }

  return (
    <div
      className="relative group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <button
        type="button"
        onClick={() => onSelect(article.id)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className="w-full text-left p-5 bg-[#151413] border border-[#ece6da]/12 hover:border-[#c83e32]/60 transition-all duration-200 cursor-pointer block focus-visible:outline-2 focus-visible:outline-[#c83e32]"
      >
        <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#9c9588] tabular-case">
          <span className="truncate">
            {article.chapterIndex}
            {article.caseNumber ? ` · ${article.caseNumber}` : ''}
          </span>
          <ArrowUpRight className="w-4 h-4 shrink-0 text-[#847d70] group-hover:text-[#c83e32] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>

        <h4 className="font-display text-lg font-semibold text-[#ece6da] group-hover:text-white mt-2 leading-snug headline-balance">
          {article.title}
        </h4>

        <p className="font-serif text-sm text-[#b5aea0] mt-2 line-clamp-2 leading-relaxed">
          {article.excerpt}
        </p>

        {/* Smoothly revealed divergence dossier preview on hover */}
        <div
          className={`mt-3 pt-3 border-t border-[#ece6da]/10 transition-opacity duration-200 ${
            hovered ? 'opacity-100' : 'opacity-75'
          }`}
        >
          <p className="font-mono text-[11px] text-[#c59b57] tracking-wide">
            Divergence Preview
          </p>
          <p className="font-serif text-xs text-[#d1cbc0] mt-1 line-clamp-2">
            <span className="text-[#847d70]">System Record: </span>
            {article.divergence.systemRecall}
          </p>
        </div>

        <div className="mt-3 flex items-center gap-2 font-mono text-[11px] text-[#847d70]">
          <span>{article.dateLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readMinutes} min read</span>
          {article.triggerWarning.enabled && (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-[#c83e32]">
                <AlertTriangle className="w-3 h-3" />
                Advisory
              </span>
            </>
          )}
        </div>
      </button>
    </div>
  );
};
