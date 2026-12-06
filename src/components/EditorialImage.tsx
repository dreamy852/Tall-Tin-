import { useState } from 'react';
import { Maximize2 } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  fig?: string;
  caption?: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  dark?: boolean;
  onZoom?: (image: { src: string; alt: string; fig?: string; caption?: string }) => void;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  fig,
  caption,
  aspectClass = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  dark = false,
  onZoom,
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <figure className={className}>
      <div
        className={`relative overflow-hidden ${aspectClass} ${
          dark ? 'bg-[#161C19]' : 'bg-[#E5E5DE]'
        } group`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onLoad={() => setLoaded(true)}
            onError={() => setHasError(true)}
            className={`w-full h-full object-cover transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              loaded ? 'opacity-100' : 'opacity-0'
            } ${onZoom ? 'group-hover:scale-[1.02]' : ''} ${imgClassName}`}
          />
        ) : (
          <div
            className={`w-full h-full flex flex-col items-center justify-center p-8 text-center ${
              dark
                ? 'bg-gradient-to-br from-[#161C19] via-[#101613] to-[#0B0F0D] text-[#A4B0A8]'
                : 'bg-gradient-to-br from-[#E9E9E3] via-[#DFDFD7] to-[#D4D4CA] text-[#4A4F4C]'
            }`}
          >
            <svg
              viewBox="0 0 64 64"
              className="w-12 h-12 mb-4 opacity-50"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
              aria-hidden="true"
            >
              <ellipse cx="32" cy="36" rx="14" ry="18" />
              <line x1="32" y1="18" x2="32" y2="54" />
              <path d="M24 22 C24 14, 40 14, 40 22" />
              <path d="M27 15 L22 9 M37 15 L42 9" />
              <path d="M18 30 L10 26 M18 38 L9 39 M20 46 L12 52" />
              <path d="M46 30 L54 26 M46 38 L55 39 M44 46 L52 52" />
            </svg>
            <p className="font-serif text-sm tracking-wide">{fig ? `${fig} · ` : ''}圖版檔案</p>
            <p className="text-xs opacity-75 mt-1 max-w-xs">{alt}</p>
          </div>
        )}

        {onZoom && !hasError && (
          <button
            type="button"
            onClick={() => onZoom({ src, alt, fig, caption })}
            aria-label={`放大檢視 ${fig ?? '圖片'}`}
            className="absolute bottom-3 right-3 p-2 bg-[#0E1210]/75 text-[#F4F4F0] opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 hover:bg-[#164E38] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4F4F0]"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {(fig || caption) && (
        <figcaption
          className={`mt-2.5 text-xs leading-relaxed flex flex-wrap gap-x-2 ${
            dark ? 'text-[#9BA69F]' : 'text-[#5A605C]'
          }`}
        >
          {fig && (
            <span className="font-mono tabular-nums tracking-wider shrink-0 opacity-85">
              {fig}
            </span>
          )}
          {fig && caption && <span aria-hidden="true">—</span>}
          {caption && <span className="font-serif">{caption}</span>}
        </figcaption>
      )}
    </figure>
  );
}
