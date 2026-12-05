import { useEffect, useRef, useState } from 'react';

interface LuxuryImageProps {
  readonly src: string;
  readonly alt: string;
  readonly fallbackGradient: string;
  readonly className?: string;
  readonly imgClassName?: string;
  readonly loading?: 'eager' | 'lazy';
}

export function LuxuryImage({
  src,
  alt,
  fallbackGradient,
  className = '',
  imgClassName = '',
  loading = 'lazy',
}: LuxuryImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  const hasError = failedSrc === src;
  const isLoaded = loadedSrc === src;

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete) {
      if (img.naturalWidth > 0) {
        setLoadedSrc(src);
      } else {
        setFailedSrc(src);
      }
    }
  }, [src]);

  return (
    <div
      className={`relative overflow-hidden bg-charcoal ${className}`}
      style={{ backgroundImage: fallbackGradient }}
    >
      {!hasError && (
        <img
          ref={imgRef}
          key={src}
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          onLoad={() => setLoadedSrc(src)}
          onError={() => setFailedSrc(src)}
          className={`h-full w-full object-cover transition-opacity duration-700 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}
