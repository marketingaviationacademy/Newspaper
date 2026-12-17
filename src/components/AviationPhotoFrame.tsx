import React, { useState } from 'react';

interface AviationPhotoFrameProps {
  src: string;
  alt: string;
  aspectClass: string;
  priority?: boolean;
  fallbackLabel: string;
  className?: string;
}

/**
 * Clean, flat, borderless editorial photograph container with graceful
 * loading transition and a domain-authentic SVG fallback if an asset ever fails.
 */
export const AviationPhotoFrame: React.FC<AviationPhotoFrameProps> = ({
  src,
  alt,
  aspectClass,
  priority = false,
  fallbackLabel,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-sm bg-[#F5F7F9] ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#F5F7F9] px-6 text-center text-[#7A8692]">
          <svg
            width="44"
            height="44"
            viewBox="0 0 48 48"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M24 8 L27 20 L40 25 L40 28 L27 26 L27 35 L31 38 L31 40 L24 38.5 L17 40 L17 38 L21 35 L21 26 L8 28 L8 25 L21 20 Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-xs font-medium tracking-wider text-[#5C6770]">
            {fallbackLabel}
          </span>
        </div>
      )}
    </div>
  );
};
