import React, { useState } from 'react';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
  fallbackCategory?: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt = 'Fashion product image',
  className = '',
  fallbackTitle,
  fallbackCategory,
  ...rest
}) => {
  const [error, setError] = useState(false);

  if (error || !src) {
    return (
      <div
        className={`bg-stone-100 flex flex-col items-center justify-center p-4 text-center select-none text-stone-600 ${className}`}
        aria-label={alt}
      >
        <svg
          className="w-10 h-10 text-stone-400 mb-2 stroke-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
        <span className="text-xs font-medium tracking-wide uppercase text-stone-500">
          {fallbackCategory || 'TrendWear'}
        </span>
        <span className="text-xs text-stone-700 font-semibold line-clamp-1 mt-0.5">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      referrerPolicy="no-referrer"
      onError={() => setError(true)}
      loading="lazy"
      {...rest}
    />
  );
};
