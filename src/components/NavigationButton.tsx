import React from 'react';
import { ArrowLeft, ArrowRight, Home } from 'lucide-react';

export const IconNavButton: React.FC<{
  kind: 'home' | 'back' | 'next';
  onClick: () => void;
  disabled?: boolean;
  label?: string;
}> = ({ kind, onClick, disabled = false, label }) => {
  const defaultLabels: Record<typeof kind, string> = {
    home: 'Go to Home screen',
    back: 'Previous screen',
    next: 'Next screen',
  };

  const isPrimaryArrow = kind === 'next';

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label || defaultLabels[kind]}
      title={label || defaultLabels[kind]}
      className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#704326] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
        isPrimaryArrow
          ? 'bg-[#704326] text-[#FFF8EB] hover:bg-[#5B351D] shadow-md hover:scale-105 active:scale-95 border-2 border-[#FFF8EB]'
          : 'bg-[#FFF8EB]/95 text-[#704326] hover:bg-[#EBCB86]/45 border-2 border-[#B98D61]/65 shadow-sm hover:scale-105 active:scale-95'
      }`}
    >
      {kind === 'home' && <Home className="w-4 h-4" />}
      {kind === 'back' && <ArrowLeft className="w-4 h-4" />}
      {kind === 'next' && <ArrowRight className="w-4 h-4" />}
    </button>
  );
};

export const ScrapbookPrimaryButton: React.FC<{
  children: React.ReactNode;
  onClick: () => void;
  variant?: 'brown' | 'sage';
  className?: string;
  disabled?: boolean;
}> = ({
  children,
  onClick,
  variant = 'brown',
  className = '',
  disabled = false,
}) => {
  const colorClasses =
    variant === 'sage'
      ? 'bg-[#829779] hover:bg-[#6E8366] text-[#FFF8EB] border-[#5E7156]'
      : 'bg-[#8C5633] hover:bg-[#704326] text-[#FFF8EB] border-[#5B351D]';

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full border-2 font-semibold text-sm sm:text-base tracking-wide shadow-md transition-all duration-150 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#704326] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${colorClasses} ${className}`}
    >
      {children}
    </button>
  );
};
