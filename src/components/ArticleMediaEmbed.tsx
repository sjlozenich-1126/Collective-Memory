import React, { useState } from 'react';
import { Film, Play, AlertTriangle } from 'lucide-react';
import { ArticleMediaBlock } from '../types/archive';
import { ArchivalImage } from './ArchivalImage';

interface ArticleMediaEmbedProps {
  block: ArticleMediaBlock;
  isPaperMode?: boolean;
}

/**
 * Safely convert YouTube or Vimeo page URLs into privacy-friendly embed URLs.
 * Returns null if the URL should be rendered via a native HTML5 <video> element.
 */
export function resolveEmbedVideoUrl(rawUrl: string): { kind: 'iframe' | 'video'; src: string } | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith('data:video/') || trimmed.startsWith('blob:')) {
    return { kind: 'video', src: trimmed };
  }

  try {
    const parsed = new URL(trimmed, window.location.origin);
    const host = parsed.hostname.toLowerCase();

    // YouTube standard, short, embed, and shorts links
    if (host.includes('youtube.com') || host.includes('youtu.be')) {
      let videoId = '';
      if (host.includes('youtu.be')) {
        videoId = parsed.pathname.slice(1).split('/')[0];
      } else if (parsed.pathname.startsWith('/embed/')) {
        videoId = parsed.pathname.replace('/embed/', '').split('/')[0];
      } else if (parsed.pathname.startsWith('/shorts/')) {
        videoId = parsed.pathname.replace('/shorts/', '').split('/')[0];
      } else {
        videoId = parsed.searchParams.get('v') || '';
      }
      if (videoId && /^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) {
        return {
          kind: 'iframe',
          src: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`,
        };
      }
    }

    // Vimeo links
    if (host.includes('vimeo.com')) {
      const match = parsed.pathname.match(/\/(?:video\/)?(\d+)/);
      if (match?.[1]) {
        return {
          kind: 'iframe',
          src: `https://player.vimeo.com/video/${match[1]}?title=0&byline=0&portrait=0`,
        };
      }
    }

    // Only allow safe http/https or relative local video paths
    if (
      parsed.protocol === 'https:' ||
      parsed.protocol === 'http:' ||
      trimmed.startsWith('/')
    ) {
      return { kind: 'video', src: trimmed };
    }
  } catch {
    if (trimmed.startsWith('/')) {
      return { kind: 'video', src: trimmed };
    }
  }

  return null;
}

export const ArticleMediaEmbed: React.FC<ArticleMediaEmbedProps> = ({
  block,
  isPaperMode = false,
}) => {
  const [videoStarted, setVideoStarted] = useState(false);

  const captionColor = isPaperMode ? 'text-[#4e473d]' : 'text-[#9c9588]';
  const exhibitColor = isPaperMode ? 'text-[#8b2820]' : 'text-[#c59b57]';
  const containerWidth =
    block.layout === 'wide' ? 'my-10 -mx-0 lg:-mr-24' : 'my-8';

  if (block.type === 'video') {
    const resolved = resolveEmbedVideoUrl(block.url);

    return (
      <figure className={`${containerWidth}`}>
        <div className="relative aspect-video w-full bg-[#090908] overflow-hidden">
          {!resolved ? (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#9c9588]">
              <Film className="w-8 h-8 mb-2 opacity-60" />
              <p className="font-mono text-xs uppercase tracking-wider">
                Video Source Unavailable
              </p>
            </div>
          ) : resolved.kind === 'iframe' ? (
            !videoStarted && block.posterUrl ? (
              <button
                type="button"
                onClick={() => setVideoStarted(true)}
                className="group relative w-full h-full cursor-pointer block focus-visible:outline-2 focus-visible:outline-[#c83e32]"
                aria-label={`Play video: ${block.caption}`}
              >
                <img
                  src={block.posterUrl}
                  alt={block.caption}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-95 transition-opacity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent flex flex-col items-center justify-center">
                  <span className="w-16 h-16 flex items-center justify-center bg-[#c83e32] text-white group-hover:bg-[#a93228] transition-colors">
                    <Play className="w-6 h-6 ml-0.5 fill-current" />
                  </span>
                  <span className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#ece6da]">
                    Play Documentary Reel
                  </span>
                </div>
              </button>
            ) : (
              <iframe
                src={videoStarted ? `${resolved.src}&autoplay=1` : resolved.src}
                title={block.caption || 'Documentary video embed'}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            )
          ) : (
            <video
              controls
              preload="metadata"
              poster={block.posterUrl || undefined}
              className="w-full h-full object-contain bg-black"
            >
              <source src={resolved.src} />
              Your browser does not support inline video playback.
            </video>
          )}
        </div>

        <figcaption className="mt-3 flex flex-wrap items-start justify-between gap-2">
          <div className="flex items-start gap-2">
            <Film className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${exhibitColor}`} />
            <p className={`font-serif italic text-xs sm:text-sm leading-relaxed ${captionColor}`}>
              {block.exhibitCode && (
                <span className={`font-mono not-italic text-[11px] mr-2 ${exhibitColor}`}>
                  {block.exhibitCode}
                </span>
              )}
              {block.caption}
            </p>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-wider opacity-60 shrink-0">
            Video Exhibit
          </span>
        </figcaption>
      </figure>
    );
  }

  if (block.type === 'gallery' && block.secondaryUrl) {
    return (
      <div className={block.layout === 'wide' ? 'my-10 lg:-mr-24' : 'my-8'}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
          <ArchivalImage
            src={block.url}
            alt={block.caption}
            caption={
              block.exhibitCode ? `${block.exhibitCode}A · ${block.caption}` : block.caption
            }
            sensitive={block.sensitive}
            aspectClass="aspect-[4/3]"
          />
          <ArchivalImage
            src={block.secondaryUrl}
            alt={block.secondaryCaption || block.caption}
            caption={
              block.secondaryCaption
                ? block.exhibitCode
                  ? `${block.exhibitCode}B · ${block.secondaryCaption}`
                  : block.secondaryCaption
                : undefined
            }
            sensitive={block.sensitive}
            aspectClass="aspect-[4/3]"
          />
        </div>
        {block.sensitive && (
          <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#c83e32]">
            <AlertTriangle className="w-3 h-3" />
            Sensitive exhibit pair — click Reveal Exhibit to view.
          </p>
        )}
      </div>
    );
  }

  return (
    <div className={containerWidth}>
      <ArchivalImage
        src={block.url}
        alt={block.caption}
        caption={block.exhibitCode ? `${block.exhibitCode} · ${block.caption}` : block.caption}
        sensitive={block.sensitive}
        aspectClass={block.layout === 'wide' ? 'aspect-[16/9]' : 'aspect-[16/10]'}
      />
    </div>
  );
};
