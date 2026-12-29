import React, { useState } from 'react';
import { AlertTriangle, Eye, EyeOff, FileImage } from 'lucide-react';

interface ArchivalImageProps {
  src: string;
  alt: string;
  caption?: string;
  sensitive?: boolean;
  variant?: 'scrapbook' | 'documentary' | 'compact';
  rotationClass?: string;
  aspectClass?: string;
  showTape?: boolean;
}

export const ArchivalImage: React.FC<ArchivalImageProps> = ({
  src,
  alt,
  caption,
  sensitive = false,
  aspectClass = 'aspect-[16/10]',
}) => {
  const [revealed, setRevealed] = useState(!sensitive);
  const [failed, setFailed] = useState(false);

  return (
    <figure className="relative w-full">
      <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#121110]`}>
        {failed ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#1b1917] to-[#11100f] text-[#b5aea0]">
            <FileImage className="w-8 h-8 mb-3 opacity-60" />
            <p className="font-mono text-xs uppercase tracking-widest">Archival Exhibit</p>
            <p className="font-serif text-sm mt-1 max-w-xs">{alt}</p>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setFailed(true)}
            className={`w-full h-full object-cover transition-all duration-500 ${
              !revealed ? 'blur-2xl scale-105 brightness-50' : 'contrast-[1.03]'
            }`}
          />
        )}

        {/* Measured scrim for sensitive archival imagery */}
        {sensitive && !revealed && (
          <div className="absolute inset-0 bg-[#0d0d0c]/75 flex flex-col items-center justify-center p-5 text-center z-10">
            <AlertTriangle className="w-6 h-6 text-[#c83e32] mb-2" />
            <p className="font-display text-base uppercase tracking-wider text-[#ece6da]">
              Sensitive Archival Exhibit
            </p>
            <p className="font-serif text-xs sm:text-sm text-[#d1cbc0] mt-1 max-w-sm leading-relaxed">
              Contains documentary imagery of extremist propaganda, hate symbols, or civil unrest.
            </p>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setRevealed(true);
              }}
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-xs font-mono uppercase tracking-wider bg-[#ece6da] text-[#141312] hover:bg-white transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              Reveal Exhibit
            </button>
          </div>
        )}

        {sensitive && revealed && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setRevealed(false);
            }}
            className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider bg-[#0d0d0c]/85 text-[#ece6da] hover:bg-[#0d0d0c] transition-colors cursor-pointer"
          >
            <EyeOff className="w-3 h-3" />
            Hide Exhibit
          </button>
        )}
      </div>

      {caption && (
        <figcaption className="mt-3 font-serif italic text-xs sm:text-sm text-[#9c9588] leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
