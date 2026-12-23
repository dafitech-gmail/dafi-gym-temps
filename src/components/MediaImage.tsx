import { useState } from 'react';
import { Dumbbell } from 'lucide-react';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

/**
 * Resilient media wrapper enforcing referrerPolicy, accessible alt text,
 * and a dark athletic fallback container so broken image frames never appear.
 */
export function MediaImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = 'relative w-full h-full overflow-hidden bg-[#141414]',
  loading = 'lazy',
  fallbackLabel = 'BASE FIT CLUB',
}: MediaImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${containerClassName} flex flex-col items-center justify-center athletic-grid-bg border border-[#292929]`}
      >
        <Dumbbell className="w-8 h-8 text-[#C8FF00]/70 mb-3" strokeWidth={1.5} />
        <span className="font-display-tight text-lg tracking-wider text-white/70">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <div className={containerClassName}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </div>
  );
}
