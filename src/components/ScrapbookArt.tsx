import React from 'react';
import { ASSETS } from '../types';

/**
 * Consistent 14-15yo Vietnamese daughter character (long black hair, crisp white collared school shirt)
 * matching the 2D ink-watercolor illustration style of Mother.
 */
export const ChildAvatar: React.FC<{
  mood?: 'curious' | 'excited' | 'happy';
  className?: string;
}> = ({ mood = 'excited', className = 'w-14 h-14' }) => {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      aria-label="Daughter illustration"
      role="img"
    >
      <circle cx="60" cy="60" r="56" fill="#FFF8EB" stroke="#B98D61" strokeWidth="2.5" />
      {/* Back long black hair */}
      <path
        d="M27 56 C24 80 28 104 34 111 L86 111 C92 104 96 80 93 56 C90 30 78 20 60 20 C42 20 30 30 27 56 Z"
        fill="#27211F"
      />
      {/* White school uniform shirt */}
      <path
        d="M32 110 C34 91 45 84 60 84 C75 84 86 91 88 110 Z"
        fill="#FFFFFF"
        stroke="#704326"
        strokeWidth="2"
      />
      {/* School collar */}
      <path
        d="M46 84 L55 96 L60 89 L65 96 L74 84"
        fill="#FFF8EB"
        stroke="#704326"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Neck */}
      <rect x="53" y="72" width="14" height="14" rx="5" fill="#FCE0CC" />
      {/* Face */}
      <path
        d="M37 52 C37 36 47 28 60 28 C73 28 83 36 83 52 C83 68 72 78 60 78 C48 78 37 68 37 52 Z"
        fill="#FDE5D4"
        stroke="#704326"
        strokeWidth="1.8"
      />
      {/* Hair bangs */}
      <path
        d="M36 52 C37 33 48 22 62 22 C76 22 85 33 84 52 C81 42 74 37 66 35 C63 40 58 43 53 45 C49 40 46 37 42 42 C39 45 37 48 36 52 Z"
        fill="#27211F"
      />
      {/* Rosy cheeks */}
      <ellipse cx="45" cy="59" rx="4.5" ry="2.5" fill="#E7B5A7" opacity="0.65" />
      <ellipse cx="75" cy="59" rx="4.5" ry="2.5" fill="#E7B5A7" opacity="0.65" />
      {/* Eyes */}
      <circle cx="49" cy="53" r="3.2" fill="#27211F" />
      <circle cx="71" cy="53" r="3.2" fill="#27211F" />
      <circle cx="48" cy="51.8" r="1.1" fill="#FFFFFF" />
      <circle cx="70" cy="51.8" r="1.1" fill="#FFFFFF" />
      {/* Eyebrows */}
      <path
        d={mood === 'curious' ? 'M44 46 Q49 43 54 46' : 'M44 47 Q49 45 54 47'}
        fill="none"
        stroke="#27211F"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d={mood === 'curious' ? 'M66 45 Q71 42 76 45' : 'M66 47 Q71 45 76 47'}
        fill="none"
        stroke="#27211F"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Smile */}
      {mood === 'excited' ? (
        <path
          d="M53 64 Q60 71 67 64 Z"
          fill="#E07A68"
          stroke="#704326"
          strokeWidth="1.5"
        />
      ) : (
        <path
          d="M53 64 Q60 69 67 64"
          fill="none"
          stroke="#704326"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
};

export const HeaderBadgeIcon: React.FC<{
  kind: 'book' | 'gradcap' | 'house' | 'abc' | 'compass';
}> = ({ kind }) => {
  switch (kind) {
    case 'book':
      return (
        <svg viewBox="0 0 64 64" className="w-8 h-8 shrink-0" aria-hidden="true">
          <path
            d="M8 16 C18 12 28 14 32 18 C36 14 46 12 56 16 L56 48 C46 44 36 46 32 50 C28 46 18 44 8 48 Z"
            fill="#FFF8EB"
            stroke="#704326"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <line x1="32" y1="18" x2="32" y2="50" stroke="#704326" strokeWidth="2.5" />
          <path d="M14 24 H26 M14 31 H26 M14 38 H23" stroke="#B98D61" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M38 24 H50 M38 31 H50 M38 38 H47" stroke="#B98D61" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'gradcap':
      return (
        <svg viewBox="0 0 64 64" className="w-8 h-8 shrink-0" aria-hidden="true">
          <polygon
            points="32,12 58,25 32,38 6,25"
            fill="#3B556D"
            stroke="#704326"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M17 31 V44 C17 48 24 52 32 52 C40 52 47 48 47 44 V31"
            fill="#4F6F8C"
            stroke="#704326"
            strokeWidth="2.4"
          />
          <path d="M54 27 V45" stroke="#EBCB86" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="54" cy="46" r="3.2" fill="#EBCB86" stroke="#704326" strokeWidth="1.6" />
        </svg>
      );
    case 'house':
      return (
        <svg viewBox="0 0 64 64" className="w-8 h-8 shrink-0" aria-hidden="true">
          <polygon
            points="32,10 56,30 8,30"
            fill="#C77456"
            stroke="#704326"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <rect
            x="14"
            y="30"
            width="36"
            height="24"
            rx="2"
            fill="#FFF8EB"
            stroke="#704326"
            strokeWidth="2.6"
          />
          <rect
            x="27"
            y="38"
            width="10"
            height="16"
            fill="#B98D61"
            stroke="#704326"
            strokeWidth="2"
          />
          <rect x="18" y="36" width="6" height="6" fill="#EBCB86" stroke="#704326" strokeWidth="1.6" />
          <rect x="40" y="36" width="6" height="6" fill="#EBCB86" stroke="#704326" strokeWidth="1.6" />
        </svg>
      );
    case 'abc':
      return (
        <svg viewBox="0 0 64 64" className="w-8 h-8 shrink-0" aria-hidden="true">
          <rect
            x="10"
            y="12"
            width="40"
            height="42"
            rx="5"
            transform="rotate(-7 30 33)"
            fill="#3B556D"
            stroke="#704326"
            strokeWidth="2.5"
          />
          <rect
            x="14"
            y="14"
            width="38"
            height="40"
            rx="4"
            transform="rotate(-7 33 34)"
            fill="#4F6F8C"
            stroke="#704326"
            strokeWidth="2"
          />
          <text
            x="33"
            y="40"
            textAnchor="middle"
            fill="#FFF8EB"
            fontSize="14"
            fontWeight="bold"
            fontFamily="Georgia, serif"
            transform="rotate(-7 33 34)"
          >
            ABC
          </text>
        </svg>
      );
    case 'compass':
      return (
        <svg viewBox="0 0 64 64" className="w-8 h-8 shrink-0" aria-hidden="true">
          <circle cx="32" cy="34" r="21" fill="#EBCB86" stroke="#704326" strokeWidth="2.6" />
          <circle cx="32" cy="34" r="16" fill="#FFF8EB" stroke="#B98D61" strokeWidth="1.8" />
          <circle cx="32" cy="10" r="4" fill="none" stroke="#704326" strokeWidth="2.5" />
          <polygon points="32,21 37,34 32,31 27,34" fill="#C77456" />
          <polygon points="32,47 37,34 32,37 27,34" fill="#704326" />
          <circle cx="32" cy="34" r="2.2" fill="#FFF8EB" stroke="#704326" strokeWidth="1.4" />
        </svg>
      );
  }
};

export const VintageCameraSticker: React.FC<{ className?: string }> = ({
  className = 'w-28 h-24',
}) => (
  <svg viewBox="0 0 140 110" className={className} aria-hidden="true">
    {/* Camera body */}
    <rect x="14" y="28" width="112" height="70" rx="12" fill="#463E3A" stroke="#2D2522" strokeWidth="3" />
    {/* Top silver plate */}
    <path
      d="M16 44 L16 36 C16 30 20 26 26 26 L44 26 L50 16 L90 16 L96 26 L114 26 C120 26 124 30 124 36 L124 44 Z"
      fill="#EAE0D0"
      stroke="#2D2522"
      strokeWidth="2.5"
    />
    {/* Shutter button & dial */}
    <rect x="30" y="18" width="12" height="8" rx="2" fill="#C9B99F" stroke="#2D2522" strokeWidth="2" />
    <rect x="100" y="19" width="14" height="7" rx="2" fill="#B98D61" stroke="#2D2522" strokeWidth="2" />
    {/* Viewfinder */}
    <rect x="61" y="22" width="18" height="12" rx="3" fill="#2D2522" />
    <rect x="65" y="25" width="10" height="6" rx="1.5" fill="#8FB3B0" />
    {/* Leather grip band */}
    <rect x="16" y="48" width="108" height="40" fill="#704326" opacity="0.5" />
    {/* Lens outer */}
    <circle cx="70" cy="64" r="26" fill="#D8CEBC" stroke="#2D2522" strokeWidth="2.6" />
    <circle cx="70" cy="64" r="20" fill="#322C2A" stroke="#2D2522" strokeWidth="2" />
    <circle cx="70" cy="64" r="14" fill="#4C6470" stroke="#1E1A18" strokeWidth="2" />
    <circle cx="64" cy="58" r="4.5" fill="#FFF8EB" opacity="0.65" />
    <circle cx="76" cy="70" r="2.2" fill="#EBCB86" opacity="0.6" />
  </svg>
);

export const PocketWatchSticker: React.FC<{ className?: string }> = ({
  className = 'w-16 h-20',
}) => (
  <svg viewBox="0 0 80 96" className={className} aria-hidden="true">
    <circle cx="40" cy="12" r="7" fill="none" stroke="#B98D61" strokeWidth="3.5" />
    <rect x="35" y="18" width="10" height="7" rx="2" fill="#B98D61" stroke="#704326" strokeWidth="1.8" />
    <circle cx="40" cy="54" r="30" fill="#EBCB86" stroke="#704326" strokeWidth="2.8" />
    <circle cx="40" cy="54" r="24" fill="#FFF8EB" stroke="#B98D61" strokeWidth="2" />
    <line x1="40" y1="34" x2="40" y2="37" stroke="#704326" strokeWidth="2" />
    <line x1="40" y1="71" x2="40" y2="74" stroke="#704326" strokeWidth="2" />
    <line x1="20" y1="54" x2="23" y2="54" stroke="#704326" strokeWidth="2" />
    <line x1="57" y1="54" x2="60" y2="54" stroke="#704326" strokeWidth="2" />
    <line x1="40" y1="54" x2="40" y2="39" stroke="#704326" strokeWidth="2.6" strokeLinecap="round" />
    <line x1="40" y1="54" x2="52" y2="49" stroke="#704326" strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="40" cy="54" r="2.8" fill="#704326" />
  </svg>
);

export const PaperPlaneSticker: React.FC<{ className?: string }> = ({
  className = 'w-14 h-12',
}) => (
  <svg viewBox="0 0 80 64" className={className} aria-hidden="true">
    <polygon
      points="6,30 72,8 48,54 34,37"
      fill="#FFF8EB"
      stroke="#704326"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <polygon
      points="72,8 34,37 37,50 48,40"
      fill="#E8D8BE"
      stroke="#704326"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

export const LightbulbDoodle: React.FC<{ className?: string }> = ({
  className = 'w-12 h-14',
}) => (
  <svg viewBox="0 0 64 72" className={className} aria-hidden="true">
    <line x1="32" y1="4" x2="32" y2="11" stroke="#EBCB86" strokeWidth="3" strokeLinecap="round" />
    <line x1="12" y1="12" x2="17" y2="17" stroke="#EBCB86" strokeWidth="3" strokeLinecap="round" />
    <line x1="52" y1="12" x2="47" y2="17" stroke="#EBCB86" strokeWidth="3" strokeLinecap="round" />
    <line x1="6" y1="30" x2="13" y2="30" stroke="#EBCB86" strokeWidth="3" strokeLinecap="round" />
    <line x1="58" y1="30" x2="51" y2="30" stroke="#EBCB86" strokeWidth="3" strokeLinecap="round" />
    <path
      d="M21 34 C21 23 43 23 43 34 C43 41 38 45 38 51 H26 C26 45 21 41 21 34 Z"
      fill="#EBCB86"
      stroke="#704326"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <path d="M29 41 C29 36 35 36 35 41" fill="none" stroke="#704326" strokeWidth="2" strokeLinecap="round" />
    <rect x="26" y="51" width="12" height="5" rx="1.5" fill="#B98D61" stroke="#704326" strokeWidth="2" />
    <rect x="27.5" y="56" width="9" height="4" rx="1.5" fill="#704326" />
  </svg>
);

export const FloralSticker: React.FC<{
  variant?: 'gold' | 'rose' | 'sage';
  className?: string;
}> = ({ variant = 'gold', className = 'w-9 h-9' }) => {
  const petal =
    variant === 'rose' ? '#E7B5A7' : variant === 'sage' ? '#829779' : '#EBCB86';
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <g fill={petal} stroke="#704326" strokeWidth="1.6">
        <circle cx="24" cy="12" r="7" />
        <circle cx="35" cy="20" r="7" />
        <circle cx="31" cy="33" r="7" />
        <circle cx="17" cy="33" r="7" />
        <circle cx="13" cy="20" r="7" />
      </g>
      <circle cx="24" cy="24" r="6" fill="#FFF8EB" stroke="#704326" strokeWidth="1.6" />
      <circle cx="24" cy="24" r="2.5" fill="#B98D61" />
    </svg>
  );
};

export const BotanicalCorner: React.FC<{
  flip?: boolean;
  className?: string;
}> = ({ flip = false, className = 'w-44 h-28' }) => (
  <svg
    viewBox="0 0 180 120"
    className={`${className} ${flip ? '-scale-x-100' : ''}`}
    aria-hidden="true"
  >
    {/* Leaves */}
    <path
      d="M12 108 C36 86 64 78 96 86 C74 102 44 112 12 108 Z"
      fill="#829779"
      opacity="0.72"
      stroke="#5E7156"
      strokeWidth="1.4"
    />
    <path
      d="M22 104 C28 74 44 50 68 38 C64 66 50 92 22 104 Z"
      fill="#95AA8B"
      opacity="0.78"
      stroke="#5E7156"
      strokeWidth="1.4"
    />
    <path
      d="M46 112 C74 96 106 94 138 104 C112 118 76 118 46 112 Z"
      fill="#829779"
      opacity="0.62"
      stroke="#5E7156"
      strokeWidth="1.2"
    />
    {/* Pink blossom */}
    <g transform="translate(36, 72)">
      <circle cx="0" cy="-10" r="8" fill="#E7B5A7" stroke="#704326" strokeWidth="1.3" />
      <circle cx="10" cy="-3" r="8" fill="#E7B5A7" stroke="#704326" strokeWidth="1.3" />
      <circle cx="6" cy="9" r="8" fill="#E7B5A7" stroke="#704326" strokeWidth="1.3" />
      <circle cx="-6" cy="9" r="8" fill="#E7B5A7" stroke="#704326" strokeWidth="1.3" />
      <circle cx="-10" cy="-3" r="8" fill="#E7B5A7" stroke="#704326" strokeWidth="1.3" />
      <circle cx="0" cy="0" r="5" fill="#EBCB86" stroke="#704326" strokeWidth="1.2" />
    </g>
    {/* Yellow wildflower */}
    <g transform="translate(76, 86)">
      <circle cx="0" cy="-7" r="5.5" fill="#EBCB86" stroke="#704326" strokeWidth="1.2" />
      <circle cx="7" cy="-2" r="5.5" fill="#EBCB86" stroke="#704326" strokeWidth="1.2" />
      <circle cx="4" cy="6" r="5.5" fill="#EBCB86" stroke="#704326" strokeWidth="1.2" />
      <circle cx="-4" cy="6" r="5.5" fill="#EBCB86" stroke="#704326" strokeWidth="1.2" />
      <circle cx="-7" cy="-2" r="5.5" fill="#EBCB86" stroke="#704326" strokeWidth="1.2" />
      <circle cx="0" cy="0" r="3.5" fill="#FFF8EB" stroke="#704326" strokeWidth="1.1" />
    </g>
  </svg>
);

export const StudyItemIllustration: React.FC<{
  itemId: 'textbook' | 'notebook' | 'computer' | 'tablet';
  className?: string;
}> = ({ itemId, className = 'w-14 h-12' }) => {
  switch (itemId) {
    case 'textbook':
      return (
        <svg viewBox="0 0 64 54" className={className} aria-hidden="true">
          <path
            d="M8 14 C18 10 28 12 32 16 C36 12 46 10 56 14 L56 44 C46 40 36 42 32 46 C28 42 18 40 8 44 Z"
            fill="#FFF8EB"
            stroke="#704326"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M8 44 L8 14 L5 17 L5 47 C16 43 26 45 32 49 C38 45 48 43 59 47 L59 17 L56 14"
            fill="none"
            stroke="#B98D61"
            strokeWidth="2.2"
          />
          <line x1="32" y1="16" x2="32" y2="46" stroke="#704326" strokeWidth="2.2" />
          <path d="M13 22 H26 M13 28 H26 M13 34 H22" stroke="#829779" strokeWidth="2" strokeLinecap="round" />
          <path d="M38 22 H50 M38 28 H50 M38 34 H46" stroke="#B98D61" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'notebook':
      return (
        <svg viewBox="0 0 64 54" className={className} aria-hidden="true">
          <rect
            x="16"
            y="8"
            width="32"
            height="38"
            rx="3"
            transform="rotate(-5 32 27)"
            fill="#FFF8EB"
            stroke="#704326"
            strokeWidth="2.4"
          />
          <rect x="22" y="13" width="18" height="7" rx="1.5" transform="rotate(-5 31 16)" fill="#E7B5A7" />
          <line x1="21" y1="25" x2="43" y2="23" stroke="#B98D61" strokeWidth="1.8" />
          <line x1="22" y1="31" x2="44" y2="29" stroke="#B98D61" strokeWidth="1.8" />
          <line x1="23" y1="37" x2="40" y2="35.5" stroke="#B98D61" strokeWidth="1.8" />
          {/* Spiral dots */}
          <circle cx="17" cy="14" r="1.6" fill="#704326" />
          <circle cx="18" cy="22" r="1.6" fill="#704326" />
          <circle cx="19" cy="30" r="1.6" fill="#704326" />
          <circle cx="20" cy="38" r="1.6" fill="#704326" />
        </svg>
      );
    case 'computer':
      return (
        <svg viewBox="0 0 64 54" className={className} aria-hidden="true">
          <rect x="10" y="9" width="44" height="28" rx="3" fill="#463E3A" stroke="#2D2522" strokeWidth="2.2" />
          <rect x="14" y="13" width="36" height="20" rx="1.5" fill="#8FB3B0" />
          <path d="M18 19 H34 M18 24 H42" stroke="#FFF8EB" strokeWidth="2" strokeLinecap="round" />
          <polygon points="10,37 54,37 60,46 4,46" fill="#D8CEBC" stroke="#704326" strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="24" y1="42" x2="40" y2="42" stroke="#704326" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'tablet':
      return (
        <svg viewBox="0 0 64 54" className={className} aria-hidden="true">
          <rect
            x="16"
            y="6"
            width="32"
            height="42"
            rx="4"
            transform="rotate(4 32 27)"
            fill="#3B332F"
            stroke="#241D1A"
            strokeWidth="2.2"
          />
          <rect
            x="20"
            y="11"
            width="24"
            height="30"
            rx="2"
            transform="rotate(4 32 26)"
            fill="#F5E8D2"
          />
          <rect x="23" y="14" width="8" height="8" rx="1.5" transform="rotate(4 27 18)" fill="#829779" />
          <rect x="33" y="15" width="8" height="8" rx="1.5" transform="rotate(4 37 19)" fill="#EBCB86" />
          <rect x="22" y="25" width="18" height="10" rx="1.5" transform="rotate(4 31 30)" fill="#E7B5A7" />
          <circle cx="31" cy="44" r="1.5" fill="#FFF8EB" />
        </svg>
      );
  }
};

export const WoodenMemoryBox: React.FC<{
  opened: boolean;
  onClick: () => void;
}> = ({ opened, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative w-full max-w-[300px] mx-auto block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#704326] rounded-xl cursor-pointer"
      aria-label={opened ? 'Family memory box opened' : 'Click to open the family memory box'}
    >
      <div className="relative pt-8 pb-1 transition-transform duration-300 group-hover:scale-[1.015]">
        {/* Lid (lifts open when opened=true) */}
        <div
          className={`relative mx-auto w-[92%] h-14 rounded-t-xl border-[3px] border-[#52301B] bg-gradient-to-b from-[#9B6B43] to-[#7C502E] shadow-md transition-all duration-500 origin-bottom ${
            opened ? '-translate-y-5 -rotate-6' : 'translate-y-2.5 rotate-0'
          }`}
        >
          {/* Decorative brass corners on lid */}
          <div className="absolute top-1.5 left-1.5 w-3.5 h-3.5 border-t-2 border-l-2 border-[#EBCB86]" />
          <div className="absolute top-1.5 right-1.5 w-3.5 h-3.5 border-t-2 border-r-2 border-[#EBCB86]" />
          {/* Wood grain lines */}
          <div className="absolute inset-x-4 top-4 h-px bg-[#52301B]/35" />
          <div className="absolute inset-x-6 top-8 h-px bg-[#52301B]/25" />
          {/* Floral carving */}
          <div className="absolute inset-x-0 bottom-1.5 flex justify-center gap-2.5 opacity-80">
            <span className="w-2 h-2 rounded-full bg-[#EBCB86]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#E7B5A7]/80" />
            <span className="w-2 h-2 rounded-full bg-[#EBCB86]/80" />
          </div>
        </div>

        {/* Peeking Polaroid photos inside the box */}
        <div
          className={`relative z-10 mx-auto w-[84%] -mt-6 flex items-end justify-center gap-1.5 transition-all duration-500 ${
            opened ? '-translate-y-4 scale-105' : 'translate-y-1'
          }`}
        >
          <div className="w-16 h-16 bg-[#FFF8EB] p-1 pb-3 shadow-md border border-[#B98D61]/50 -rotate-12 transform transition-transform group-hover:-rotate-15">
            <img
              src={ASSETS.classroomPast}
              alt="Vintage classroom memory"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover sepia-[0.25]"
            />
          </div>
          <div className="w-20 h-20 bg-[#FFF8EB] p-1 pb-4 shadow-lg border border-[#B98D61]/60 rotate-2 -mx-2.5 z-10">
            <img
              src={ASSETS.familyPast}
              alt="Vintage family memory"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-16 h-16 bg-[#FFF8EB] p-1 pb-3 shadow-md border border-[#B98D61]/50 rotate-12 transform transition-transform group-hover:rotate-15">
            <img
              src={ASSETS.familyNow}
              alt="Modern family memory"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Box base */}
        <div className="relative z-20 -mt-4 mx-auto w-[96%] h-24 rounded-b-xl rounded-t-sm border-[3px] border-[#52301B] bg-gradient-to-b from-[#8A5A36] via-[#704326] to-[#5B351D] shadow-xl">
          {/* Brass clasp */}
          <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-10 h-6 rounded-md bg-[#EBCB86] border-2 border-[#52301B] flex items-center justify-center shadow-sm">
            <div className="w-2.5 h-2.5 rounded-full bg-[#52301B]" />
          </div>
          {/* Front carved trim & brass corner brackets */}
          <div className="absolute inset-x-3 top-3 bottom-2 border border-[#B98D61]/45 rounded-md pointer-events-none" />
          <div className="absolute bottom-1.5 left-1.5 w-4 h-4 border-b-2 border-l-2 border-[#EBCB86]/80" />
          <div className="absolute bottom-1.5 right-1.5 w-4 h-4 border-b-2 border-r-2 border-[#EBCB86]/80" />
          {/* Handwritten label plate on wooden box */}
          <div className="absolute inset-x-0 bottom-3.5 flex justify-center">
            <span className="px-3 py-0.5 bg-[#FFF8EB]/95 border border-[#B98D61] rounded-sm font-hand text-base text-[#704326] shadow-sm">
              {opened ? 'Memory Box Opened ♥' : 'Family Keepsakes'}
            </span>
          </div>
        </div>
      </div>
    </button>
  );
};
