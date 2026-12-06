import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { DisplayMode } from '../types';
import { speakJp } from '../utils/speech';

interface JapaneseTextProps {
  jp: string;
  kana?: string;
  romaji?: string;
  pt?: string;
  displayMode: DisplayMode;
  speechRate?: number;
  showPt?: boolean;
  showAudio?: boolean;
  audioOverride?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const JapaneseText: React.FC<JapaneseTextProps> = ({
  jp,
  kana,
  romaji,
  pt,
  displayMode,
  speechRate = 0.92,
  showPt = true,
  showAudio = true,
  audioOverride,
  size = 'md',
  className = '',
}) => {
  const [speaking, setSpeaking] = useState(false);

  const handlePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSpeaking(true);
    speakJp(audioOverride ?? kana ?? jp, {
      rate: speechRate,
      onEnd: () => setSpeaking(false),
    });
  };

  const jpSize =
    size === 'lg'
      ? 'text-lg sm:text-xl font-bold'
      : size === 'sm'
      ? 'text-sm font-semibold'
      : 'text-base font-semibold';

  const showKana =
    displayMode !== 'kanji-only' && kana && kana.replace(/\s+/g, '') !== jp.replace(/\s+/g, '');
  const showRomaji = displayMode === 'furigana-romaji' && romaji;

  return (
    <div className={`flex items-start gap-2.5 ${className}`}>
      {showAudio && (
        <button
          type="button"
          onClick={handlePlay}
          title="Ouvir pronúncia em japonês"
          className={`mt-0.5 shrink-0 inline-flex items-center justify-center rounded-full border transition-all cursor-pointer ${
            size === 'sm' ? 'w-7 h-7' : 'w-8 h-8'
          } ${
            speaking
              ? 'bg-[#C84B31] text-white border-[#C84B31] scale-105 shadow-sm'
              : 'bg-[#FAF7F2] text-[#C84B31] border-[#E8DFD3] hover:bg-[#C84B31] hover:text-white hover:border-[#C84B31]'
          }`}
        >
          <Volume2 className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
        </button>
      )}
      <div className="min-w-0 flex-1">
        <p className={`font-jp text-[#1E1B18] leading-snug break-words ${jpSize}`}>{jp}</p>
        {showKana && (
          <p className="font-jp text-xs sm:text-[13px] text-[#6E6259] mt-0.5 leading-snug">
            {kana}
          </p>
        )}
        {showRomaji && (
          <p className="text-xs text-[#8C7E72] italic mt-0.5 leading-snug">{romaji}</p>
        )}
        {showPt && pt && (
          <p className="text-xs sm:text-sm text-[#4A433D] mt-1 leading-snug">{pt}</p>
        )}
      </div>
    </div>
  );
};
