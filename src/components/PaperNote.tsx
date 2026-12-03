import React from 'react';

interface PaperNoteProps {
  children: React.ReactNode;
  variant?: 'ivory' | 'cream' | 'rose' | 'gold' | 'sage' | 'lined';
  torn?: boolean;
  dashed?: boolean;
  tape?: 'gold' | 'sage' | 'rose' | 'none';
  className?: string;
  contentClassName?: string;
}

const VARIANT_BG: Record<NonNullable<PaperNoteProps['variant']>, string> = {
  ivory: 'bg-[#FFF8EB]',
  cream: 'bg-[#F5E8D2]',
  rose: 'bg-[#F4D8CF]',
  gold: 'bg-[#F6E2AE]',
  sage: 'bg-[#D7E2CF]',
  lined: 'lined-paper',
};

export const PaperNote: React.FC<PaperNoteProps> = ({
  children,
  variant = 'ivory',
  torn = false,
  dashed = false,
  tape = 'none',
  className = '',
  contentClassName = 'p-3 sm:p-3.5',
}) => {
  const tapeClass =
    tape === 'sage'
      ? 'washi-tape-sage'
      : tape === 'rose'
        ? 'washi-tape-rose'
        : 'washi-tape';

  return (
    <div className={`relative paper-shadow ${className}`}>
      {tape !== 'none' && (
        <span
          aria-hidden="true"
          className={`absolute -top-2 left-1/2 -translate-x-1/2 w-16 h-4 ${tapeClass} rotate-1 z-10 pointer-events-none`}
        />
      )}
      <div
        className={`${VARIANT_BG[variant]} ${
          torn ? 'torn-paper-card' : 'rounded-lg border border-[#B98D61]/55'
        } ${contentClassName} text-[#704326]`}
      >
        {dashed ? (
          <div className="border-2 border-dashed border-[#B98D61]/50 rounded-md p-2.5 sm:p-3">
            {children}
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  );
};
