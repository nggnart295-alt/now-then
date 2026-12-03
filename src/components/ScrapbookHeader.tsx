import React from 'react';
import { HeaderBadgeIcon } from './ScrapbookArt';

interface ScrapbookHeaderProps {
  icon: 'book' | 'gradcap' | 'house' | 'abc' | 'compass';
  title: string;
  subtitle: string;
  extraDecor?: React.ReactNode;
}

export const ScrapbookHeader: React.FC<ScrapbookHeaderProps> = ({
  icon,
  title,
  subtitle,
  extraDecor,
}) => {
  return (
    <div className="relative z-10 flex items-center gap-2 mb-0">
      <div className="torn-paper-ribbon paper-shadow bg-[#FFF8EB]/95 px-3.5 sm:px-4 py-1.5 pr-6 flex items-center gap-2.5">
        <HeaderBadgeIcon kind={icon} />
        <div>
          <h1 className="font-serif-display font-bold text-lg sm:text-xl xl:text-[22px] leading-tight text-[#704326]">
            {title}
          </h1>
          <p className="font-hand text-sm sm:text-base text-[#704326]/90 leading-tight">
            {subtitle}
          </p>
        </div>
      </div>
      {extraDecor && <div className="hidden sm:flex items-center gap-1.5 shrink-0">{extraDecor}</div>}
    </div>
  );
};
