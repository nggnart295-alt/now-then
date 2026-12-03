import React, { useState } from 'react';
import { Camera } from 'lucide-react';

interface ScrapbookPhotoProps {
  src: string;
  alt: string;
  label?: string;
  caption?: string;
  labelPosition?: 'top' | 'bottom';
  tilt?: 'left' | 'right' | 'none';
  tapeVariant?: 'gold' | 'sage' | 'rose' | 'none';
  sepia?: boolean;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
  aspectClass?: string;
}

export const ScrapbookPhoto: React.FC<ScrapbookPhotoProps> = ({
  src,
  alt,
  label,
  caption,
  labelPosition = 'top',
  tilt = 'none',
  tapeVariant = 'gold',
  sepia = false,
  selected = false,
  onClick,
  className = '',
  aspectClass = 'aspect-[4/3]',
}) => {
  const [imgError, setImgError] = useState(false);

  const rotateClass =
    tilt === 'left'
      ? '-rotate-2 hover:rotate-0'
      : tilt === 'right'
        ? 'rotate-2 hover:rotate-0'
        : '';

  const tapeClass =
    tapeVariant === 'sage'
      ? 'washi-tape-sage'
      : tapeVariant === 'rose'
        ? 'washi-tape-rose'
        : 'washi-tape';

  const Wrapper = onClick ? 'button' : 'div';

  return (
    <Wrapper
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`relative bg-[#FFF8EB] p-1.5 sm:p-2 pb-2.5 rounded-[3px] border border-[#B98D61]/45 polaroid-shadow transition-all duration-200 text-left ${rotateClass} ${
        selected ? 'ring-3 ring-[#829779] scale-[1.02]' : ''
      } ${onClick ? 'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#704326]' : ''} ${className}`}
    >
      {/* Decorative washi tape */}
      {tapeVariant !== 'none' && (
        <span
          aria-hidden="true"
          className={`absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-4 ${tapeClass} -rotate-2 z-10 pointer-events-none`}
        />
      )}

      {/* Optional top label tab */}
      {label && labelPosition === 'top' && (
        <div className="mb-1 text-center">
          <span className="inline-block px-2.5 py-0.5 bg-[#EBCB86]/55 border border-[#B98D61]/40 font-serif-display font-bold text-xs sm:text-sm text-[#704326] tracking-wide">
            {label}
          </span>
        </div>
      )}

      {/* Photo image with resilient fallback */}
      <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#E9DAC0] border border-[#B98D61]/30`}>
        {!imgError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className={`w-full h-full object-cover transition-transform duration-300 ${
              sepia ? 'sepia-[0.22]' : ''
            }`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center bg-gradient-to-br from-[#F5E8D2] to-[#E9DAC0] text-[#704326]">
            <Camera className="w-6 h-6 mb-1 opacity-60" />
            <span className="font-hand text-base">{alt}</span>
          </div>
        )}
      </div>

      {/* Caption or bottom label */}
      {(caption || (label && labelPosition === 'bottom')) && (
        <div className="mt-1.5 text-center px-1">
          {label && labelPosition === 'bottom' && (
            <p className="font-serif-display font-bold text-xs text-[#704326]">{label}</p>
          )}
          {caption && (
            <p className="font-hand text-base sm:text-[17px] leading-tight text-[#704326]">
              {caption}
            </p>
          )}
        </div>
      )}
    </Wrapper>
  );
};
