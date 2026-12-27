import React, { useState } from 'react';
import { Volume2, BookOpen } from 'lucide-react';
import { formatMorse, MORSE_TABLE } from '../archive/morse';
import { archiveSfx } from '../archive/sfx';

interface MorseGuideProps {
  defaultOpen?: boolean;
  highlightLetters?: string[];
}

export const MorseGuide: React.FC<MorseGuideProps> = ({
  defaultOpen = false,
  highlightLetters = [],
}) => {
  const [open, setOpen] = useState(defaultOpen);
  const [playingLetter, setPlayingLetter] = useState<string | null>(null);

  const playLetter = (letter: string, code: string) => {
    archiveSfx.unlock();
    setPlayingLetter(letter);
    archiveSfx.playMorseCode(code);
    window.setTimeout(() => setPlayingLetter(null), Math.max(450, code.length * 260));
  };

  return (
    <div className="rounded-lg bg-[#121815] border border-[#2c3a32] overflow-hidden">
      <button
        type="button"
        onClick={() => {
          archiveSfx.unlock();
          archiveSfx.playPaperFlip();
          setOpen((v) => !v);
        }}
        className="w-full min-h-[48px] px-3.5 py-2.5 flex items-center justify-between gap-2 text-left text-sm font-semibold text-[#f5b342] hover:bg-[#19211d] cursor-pointer"
      >
        <span className="flex items-center gap-2">
          <BookOpen size={17} />
          Mors Alfabesi Kılavuzu (Açık Anlatım)
        </span>
        <span className="text-xs font-mono text-[#9caea1]">
          {open ? 'Gizle' : 'Aç'}
        </span>
      </button>

      {open && (
        <div className="px-3.5 pb-4 pt-1 border-t border-[#222d26] space-y-3">
          {/* Plain beginner explanation */}
          <div className="p-3 rounded-md bg-[#0f1411] border border-[#243028] text-xs text-[#d6dfd8] leading-relaxed space-y-1.5">
            <p>
              <strong>Mors nasıl okunur?</strong> Sadece iki işaret vardır:
            </p>
            <p className="font-mono text-[#f5b342]">
              · (Nokta) = KISA bip sesi &nbsp;·&nbsp; — (Çizgi) = UZUN bip sesi
            </p>
            <p className="text-[#a8b6ac]">
              Her harfin kendine özel kısa/uzun dizilimi vardır. Örneğin <strong>A</strong> harfi{' '}
              <span className="font-mono text-[#4ade80]">· —</span> (kısa-uzun). Aşağıdaki herhangi bir harfe dokunursan{' '}
              <strong>sesini hemen dinleyebilirsin.</strong>
            </p>
          </div>

          {/* Interactive Letter Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {MORSE_TABLE.map((item) => {
              const isHighlighted = highlightLetters.includes(item.letter);
              const isPlaying = playingLetter === item.letter;
              return (
                <button
                  key={item.letter}
                  type="button"
                  onClick={() => playLetter(item.letter, item.code)}
                  className={`min-h-[54px] p-2 rounded-md border text-left flex flex-col justify-between transition-colors cursor-pointer ${
                    isPlaying
                      ? 'bg-[#2a2414] border-[#f5b342]'
                      : isHighlighted
                        ? 'bg-[#16261d] border-[#4ade80]/60 hover:border-[#4ade80]'
                        : 'bg-[#171d19] border-[#26312a] hover:border-[#f5b342]/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-sm font-bold text-[#f2f5f2]">
                      {item.label}
                    </span>
                    <Volume2
                      size={13}
                      className={isPlaying ? 'text-[#f5b342]' : 'text-[#6c7d72]'}
                    />
                  </div>
                  <div className="font-mono text-base font-bold tracking-wider text-[#f5b342]">
                    {formatMorse(item.code)}
                  </div>
                  <div className="text-[10px] text-[#94a69a] leading-tight">
                    {item.tip}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
