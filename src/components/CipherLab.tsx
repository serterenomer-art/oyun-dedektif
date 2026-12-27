import React, { useMemo, useState } from 'react';
import { Check, Delete, KeyRound, Volume2 } from 'lucide-react';
import {
  caesarShiftText,
  charToMorse,
  formatMorse,
  toMorseKey,
  TR_ALPHABET,
  wordToMorseRaw,
} from '../archive/morse';
import { archiveSfx } from '../archive/sfx';
import type { ArchiveCase, CaseProgress } from '../archive/types';
import { MorseGuide } from './MorseGuide';
import { SymbolIllustration } from './SymbolIllustration';

interface CipherLabProps {
  activeCase: ArchiveCase;
  progress: CaseProgress;
  onCaesarSolved: () => void;
  onMorseSolved: () => void;
  onCipherSolved: () => void;
  onWrongAttempt: (msg: string) => void;
}

export const CipherLab: React.FC<CipherLabProps> = ({
  activeCase,
  progress,
  onCaesarSolved,
  onMorseSolved,
  onCipherSolved,
  onWrongAttempt,
}) => {
  // Caesar state
  const [shift, setShift] = useState(0);
  const cipherText = useMemo(
    () =>
      activeCase.caesarPlain
        ? caesarShiftText(activeCase.caesarPlain, activeCase.caesarShift ?? 3)
        : '',
    [activeCase.caesarPlain, activeCase.caesarShift],
  );
  const decodedPreview = useMemo(
    () => (cipherText ? caesarShiftText(cipherText, shift) : ''),
    [cipherText, shift],
  );

  // Morse state
  const morseLetters = useMemo(
    () => Array.from(activeCase.morseWord ?? ''),
    [activeCase.morseWord],
  );
  const [morsePicks, setMorsePicks] = useState<string[]>(() =>
    Array.from(activeCase.morseWord ?? '').map(() => ''),
  );
  const morseHighlightKeys = useMemo(
    () => morseLetters.map((c) => toMorseKey(c)),
    [morseLetters],
  );
  const morseChoiceRows = useMemo(
    () =>
      morseLetters.map((target, idx) => {
        const tIdx = TR_ALPHABET.indexOf(target);
        const set = [target];
        let step = 4 + idx * 3;
        while (set.length < 4) {
          const cand = TR_ALPHABET[(tIdx + step) % TR_ALPHABET.length];
          if (!set.includes(cand)) set.push(cand);
          step += 3;
        }
        const rot = (idx + 1) % 4;
        return [...set.slice(rot), ...set.slice(0, rot)];
      }),
    [morseLetters],
  );

  // Symbol quiz state (Case 2)
  const [symAnswers, setSymAnswers] = useState<Record<string, string>>({});

  // PIN keypad state (Case 3)
  const [pin, setPin] = useState('');

  // MODE 1: CAESAR + MORSE (Case 1)
  if (activeCase.cipherMode === 'caesar_morse') {
    return (
      <div className="space-y-4">
        {/* Part 1: Caesar Wheel */}
        <div className="p-4 rounded-xl bg-[#141a16] border border-[#2c3a32] space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-mono text-[#f5b342]">ADIM 1 · SEZAR ÇARKI</div>
              <h3 className="text-base font-bold text-[#f2f5f2]">Şifreli Telgrafı Çöz</h3>
            </div>
            {progress.cipherSolved && (
              <span className="text-xs font-mono text-[#4ade80] flex items-center gap-1">
                <Check size={14} /> Çözüldü
              </span>
            )}
          </div>

          <p className="text-xs text-[#b9c8bd] leading-relaxed">{activeCase.caesarClue}</p>

          <div className="grid grid-cols-2 gap-2.5 text-center">
            <div className="p-2.5 rounded-lg bg-[#0d120f] border border-[#243028]">
              <div className="text-[10px] font-mono text-[#8fa195]">ŞİFRELİ METİN</div>
              <div className="font-mono text-xl font-bold tracking-[0.2em] text-[#f5b342] mt-1">
                {cipherText}
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-[#0d120f] border border-[#243028]">
              <div className="text-[10px] font-mono text-[#8fa195]">ÇÖZÜM ÖNİZLEME</div>
              <div
                className={`font-mono text-xl font-bold tracking-[0.2em] mt-1 ${
                  decodedPreview === activeCase.caesarPlain ? 'text-[#4ade80]' : 'text-[#f2f5f2]'
                }`}
              >
                {progress.cipherSolved ? activeCase.caesarPlain : decodedPreview}
              </div>
            </div>
          </div>

          {!progress.cipherSolved && (
            <>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    archiveSfx.unlock();
                    archiveSfx.playTypeClick();
                    setShift((s) => Math.max(-14, s - 1));
                  }}
                  className="min-h-[46px] min-w-[52px] rounded-lg bg-[#1d2520] border border-[#344239] font-mono text-lg font-bold text-white cursor-pointer"
                >
                  −
                </button>
                <div className="flex-1 text-center">
                  <input
                    type="range"
                    min={-14}
                    max={14}
                    step={1}
                    value={shift}
                    aria-label="Sezar kaydırma değeri"
                    onChange={(e) => setShift(Number(e.target.value))}
                    className="w-full h-8 accent-[#f5b342] cursor-pointer"
                  />
                  <div className="text-[11px] font-mono text-[#f5b342]">
                    Kaydırma: {shift > 0 ? `+${shift}` : shift}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    archiveSfx.unlock();
                    archiveSfx.playTypeClick();
                    setShift((s) => Math.min(14, s + 1));
                  }}
                  className="min-h-[46px] min-w-[52px] rounded-lg bg-[#1d2520] border border-[#344239] font-mono text-lg font-bold text-white cursor-pointer"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  archiveSfx.unlock();
                  if (decodedPreview === activeCase.caesarPlain) {
                    onCaesarSolved();
                  } else {
                    onWrongAttempt('Sezar şifresi eşleşmedi! Pusulaya göre −3 kaydır.');
                  }
                }}
                className="w-full min-h-[48px] rounded-lg bg-[#f5b342] hover:bg-[#ffc15c] text-[#141714] font-bold text-sm cursor-pointer"
              >
                Telgraf Şifresini Onayla
              </button>
            </>
          )}
        </div>

        {/* Part 2: Morse Decoder */}
        <div className="p-4 rounded-xl bg-[#141a16] border border-[#2c3a32] space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-mono text-[#4ade80]">ADIM 2 · MORS SİNYALİ</div>
              <h3 className="text-base font-bold text-[#f2f5f2]">Mors Kelimesini Çöz</h3>
            </div>
            {progress.morseSolved && (
              <span className="text-xs font-mono text-[#4ade80] flex items-center gap-1">
                <Check size={14} /> Çözüldü
              </span>
            )}
          </div>

          <p className="text-xs text-[#b9c8bd] leading-relaxed">{activeCase.morseClue}</p>

          <button
            type="button"
            onClick={() => {
              archiveSfx.unlock();
              archiveSfx.playMorseCode(wordToMorseRaw(activeCase.morseWord ?? ''));
            }}
            className="w-full min-h-[46px] rounded-lg bg-[#1d2520] hover:bg-[#25302a] border border-[#36473d] text-[#f5b342] font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <Volume2 size={17} /> Mors Sinyalini Dinle
          </button>

          {!progress.morseSolved ? (
            <>
              <div className="space-y-2.5">
                {morseLetters.map((ch, idx) => (
                  <div
                    key={`${ch}-${idx}`}
                    className="p-3 rounded-lg bg-[#0f1411] border border-[#243028]"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono text-[#9eb0a3]">Harf {idx + 1}</span>
                      <span className="font-mono text-lg font-bold tracking-[0.2em] text-[#f5b342]">
                        {formatMorse(charToMorse(ch))}
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {morseChoiceRows[idx].map((opt) => {
                        const active = morsePicks[idx] === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              archiveSfx.unlock();
                              archiveSfx.playTypeClick();
                              setMorsePicks((prev) => {
                                const c = [...prev];
                                c[idx] = opt;
                                return c;
                              });
                            }}
                            className={`min-h-[44px] rounded-md font-mono text-base font-bold border cursor-pointer ${
                              active
                                ? 'bg-[#f5b342] border-[#f5b342] text-[#141714]'
                                : 'bg-[#171e1a] border-[#2e3b33] text-[#f2f5f2]'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  archiveSfx.unlock();
                  if (morsePicks.join('') === activeCase.morseWord) {
                    onMorseSolved();
                  } else {
                    onWrongAttempt('Mors kelime eşleşmedi! Alttaki kılavuzdan kontrol et.');
                  }
                }}
                className="w-full min-h-[48px] rounded-lg bg-[#4ade80] hover:bg-[#61e892] text-[#0c140e] font-bold text-sm cursor-pointer"
              >
                Mors Çözümünü Onayla
              </button>
            </>
          ) : (
            <div className="p-3 rounded-lg bg-[#132219] border border-[#4ade80]/40 text-center font-mono text-lg font-bold text-[#4ade80]">
              Çözülen Kelime: {activeCase.morseWord}
            </div>
          )}
        </div>

        {/* Full Interactive Morse Guide always right below! */}
        <MorseGuide defaultOpen={true} highlightLetters={morseHighlightKeys} />
      </div>
    );
  }

  // MODE 2: 18th Century Symbol Matching (Case 2)
  if (activeCase.cipherMode === 'symbols') {
    const items = activeCase.symbolItems ?? [];
    return (
      <div className="space-y-4">
        <div className="p-3.5 rounded-lg bg-[#141a16] border border-[#2c3a32] text-xs text-[#d6dfd8] leading-relaxed">
          18. yüzyıl ajanlarının kullandığı 4 gizli işaretin gerçek anlamını çizimlere ve{' '}
          <strong>Dosyalar</strong> sekmesindeki raporlara bakarak eşleştir.
        </div>

        {items.map((item) => (
          <div
            key={item.id}
            className="p-3.5 rounded-xl bg-[#141a16] border border-[#2c3a32] space-y-3"
          >
            <SymbolIllustration art={item.art} className="w-full h-32" />
            <div>
              <h4 className="text-sm font-bold text-[#f2f5f2]">{item.title}</h4>
              <p className="text-xs text-[#a8b6ac]">{item.visualNote}</p>
            </div>
            <div className="space-y-2">
              {item.choices.map((choice) => {
                const picked = symAnswers[item.id] === choice;
                return (
                  <button
                    key={choice}
                    type="button"
                    disabled={progress.cipherSolved}
                    onClick={() => {
                      archiveSfx.unlock();
                      archiveSfx.playTypeClick();
                      setSymAnswers((prev) => ({ ...prev, [item.id]: choice }));
                    }}
                    className={`w-full min-h-[44px] px-3 py-2 rounded-lg border text-left text-xs font-medium cursor-pointer transition-colors ${
                      picked
                        ? 'bg-[#f5b342] border-[#f5b342] text-[#141714] font-bold'
                        : 'bg-[#0f1411] border-[#29352d] text-[#e5ece7] hover:border-[#f5b342]/60'
                    }`}
                  >
                    {choice}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {!progress.cipherSolved ? (
          <button
            type="button"
            onClick={() => {
              archiveSfx.unlock();
              const ok = items.every((it) => symAnswers[it.id] === it.correctMeaning);
              if (ok) onCipherSolved();
              else onWrongAttempt('En az bir sembol yanlış eşleşti! Dosyalar sekmesindeki raporları tekrar incele.');
            }}
            className="w-full min-h-[50px] rounded-lg bg-[#f5b342] hover:bg-[#ffc15c] text-[#141714] font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <KeyRound size={17} /> İşaretleri Doğrula
          </button>
        ) : (
          <div className="p-3 rounded-lg bg-[#132219] border border-[#4ade80]/40 text-center text-sm font-bold text-[#4ade80]">
            Tüm 18. Yüzyıl Sembolleri Çözüldü
          </div>
        )}
      </div>
    );
  }

  // MODE 3: Modern Phone PIN & Transfer Trace (Case 3)
  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl bg-[#141a16] border border-[#2c3a32] space-y-3">
        <div>
          <div className="text-[11px] font-mono text-[#4ade80]">MODERN TERMİNAL</div>
          <h3 className="text-base font-bold text-[#f2f5f2]">
            Kilitli Çanta &amp; Transfer PIN Kodu
          </h3>
        </div>
        <p className="text-xs text-[#b9c8bd] leading-relaxed">{activeCase.pinClue}</p>

        {/* PIN Display */}
        <div className="grid grid-cols-4 gap-2 max-w-[240px] mx-auto py-2">
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="h-14 rounded-lg bg-[#0d120f] border border-[#344239] flex items-center justify-center font-mono text-2xl font-bold text-[#f5b342]"
            >
              {progress.cipherSolved ? activeCase.pinTarget?.[idx] : pin[idx] ?? '•'}
            </div>
          ))}
        </div>

        {!progress.cipherSolved ? (
          <>
            <div className="grid grid-cols-3 gap-2 max-w-[260px] mx-auto">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'DEL'].map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    archiveSfx.unlock();
                    archiveSfx.playTypeClick();
                    if (key === 'C') setPin('');
                    else if (key === 'DEL') setPin((p) => p.slice(0, -1));
                    else setPin((p) => (p.length < 4 ? p + key : p));
                  }}
                  className="min-h-[50px] rounded-lg bg-[#1d2520] hover:bg-[#26312b] border border-[#324038] font-mono text-lg font-bold text-[#f2f5f2] flex items-center justify-center cursor-pointer"
                >
                  {key === 'DEL' ? <Delete size={18} /> : key}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                archiveSfx.unlock();
                if (pin === activeCase.pinTarget) {
                  onCipherSolved();
                } else {
                  setPin('');
                  onWrongAttempt('Hatalı PIN! Banka dekontundaki 4 haneli referans koduna bak.');
                }
              }}
              className="w-full min-h-[50px] rounded-lg bg-[#4ade80] hover:bg-[#61e892] text-[#0c140e] font-bold text-sm cursor-pointer"
            >
              PIN Kodunu Doğrula
            </button>
          </>
        ) : (
          <div className="p-3 rounded-lg bg-[#132219] border border-[#4ade80]/40 text-center font-mono text-sm font-bold text-[#4ade80]">
            Çanta Kilidi Açıldı — Kod Doğrulandı ({activeCase.pinTarget})
          </div>
        )}
      </div>

      {/* Keep Morse Guide accessible anywhere if player wants to browse */}
      <MorseGuide defaultOpen={false} />
    </div>
  );
};
