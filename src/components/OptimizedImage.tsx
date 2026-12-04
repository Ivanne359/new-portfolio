import { useState } from 'react';
import { Layers } from 'lucide-react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackTitle?: string;
  accentHex?: string;
}

export function OptimizedImage({
  src,
  alt,
  className = '',
  priority = false,
  fallbackTitle,
  accentHex = '#C8FA19',
}: OptimizedImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-[#161616] text-[#F5F2EB] p-6 text-center ${className}`}
      >
        <div
          className="flex h-10 w-10 items-center justify-center rounded-xl"
          style={{ backgroundColor: accentHex, color: '#111111' }}
        >
          <Layers className="h-5 w-5" aria-hidden="true" />
        </div>
        {fallbackTitle && (
          <span className="font-display text-sm font-bold tracking-tight">{fallbackTitle}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={`${className} transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-90'}`}
    />
  );
}
