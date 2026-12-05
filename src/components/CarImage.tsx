import {Car as CarIcon} from 'lucide-react';
import {useState} from 'react';
import {isSafeImageUrl} from '../types/database';

interface CarImageProps {
  src?: string | null;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function CarImage({src, alt, className = '', fallbackLabel}: CarImageProps) {
  const [hasError, setHasError] = useState(false);
  const validSrc = isSafeImageUrl(src) ? src!.trim() : null;

  if (!validSrc || hasError) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-[var(--color-sky-tint)] to-[var(--color-cloudy)] flex flex-col items-center justify-center p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <CarIcon className="w-10 h-10 text-[var(--color-sky-deep)] mb-2" aria-hidden="true" />
        {fallbackLabel && (
          <span className="text-xs font-medium text-[var(--color-muted)] line-clamp-1">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={validSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
