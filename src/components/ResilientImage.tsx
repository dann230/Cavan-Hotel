import React, {useState} from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  loading?: 'eager' | 'lazy';
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'Cavan Hotels',
  fallbackSubtitle = 'Benin City Sanctuary',
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#064440] via-[#053B38] to-[#042B28] text-[#FAF5E8] p-6 text-center ${className}`}
      >
        <span className="font-serif text-2xl tracking-tight text-[#FAF5E8]">{fallbackTitle}</span>
        <span className="mt-1 text-xs tracking-wide text-[#E5C76B]">{fallbackSubtitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
