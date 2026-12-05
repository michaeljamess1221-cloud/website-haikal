import {useState} from 'react';
import {ShoeLogo} from './ShoeLogo';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-neutral-100 text-neutral-500 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ShoeLogo className="w-12 h-12 text-neutral-400 mb-2" />
        <span className="text-xs font-medium text-neutral-600">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
