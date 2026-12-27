export const TR_ALPHABET = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ';

export const MORSE_TABLE: Array<{ letter: string; label: string; code: string; tip: string }> = [
  { letter: 'A', label: 'A', code: '.-', tip: 'Kısa - Uzun' },
  { letter: 'B', label: 'B', code: '-...', tip: 'Uzun - 3 Kısa' },
  { letter: 'C', label: 'C / Ç', code: '-.-.', tip: 'Uzun Kısa Uzun Kısa' },
  { letter: 'D', label: 'D', code: '-..', tip: 'Uzun - 2 Kısa' },
  { letter: 'E', label: 'E', code: '.', tip: 'Tek Kısa' },
  { letter: 'F', label: 'F', code: '..-.', tip: '2 Kısa Uzun Kısa' },
  { letter: 'G', label: 'G / Ğ', code: '--.', tip: '2 Uzun - Kısa' },
  { letter: 'H', label: 'H', code: '....', tip: '4 Kısa' },
  { letter: 'I', label: 'I / İ', code: '..', tip: '2 Kısa' },
  { letter: 'J', label: 'J', code: '.---', tip: 'Kısa - 3 Uzun' },
  { letter: 'K', label: 'K', code: '-.-', tip: 'Uzun Kısa Uzun' },
  { letter: 'L', label: 'L', code: '.-..', tip: 'Kısa Uzun 2 Kısa' },
  { letter: 'M', label: 'M', code: '--', tip: '2 Uzun' },
  { letter: 'N', label: 'N', code: '-.', tip: 'Uzun - Kısa' },
  { letter: 'O', label: 'O / Ö', code: '---', tip: '3 Uzun' },
  { letter: 'P', label: 'P', code: '.--.', tip: 'Kısa 2 Uzun Kısa' },
  { letter: 'R', label: 'R', code: '.-.', tip: 'Kısa Uzun Kısa' },
  { letter: 'S', label: 'S / Ş', code: '...', tip: '3 Kısa' },
  { letter: 'T', label: 'T', code: '-', tip: 'Tek Uzun' },
  { letter: 'U', label: 'U / Ü', code: '..-', tip: '2 Kısa - Uzun' },
  { letter: 'V', label: 'V', code: '...-', tip: '3 Kısa - Uzun' },
  { letter: 'Y', label: 'Y', code: '-.--', tip: 'Uzun Kısa 2 Uzun' },
  { letter: 'Z', label: 'Z', code: '--..', tip: '2 Uzun - 2 Kısa' },
];

export function toMorseKey(ch: string): string {
  const up = ch.toLocaleUpperCase('tr-TR');
  const map: Record<string, string> = {
    Ç: 'C',
    Ğ: 'G',
    İ: 'I',
    Ö: 'O',
    Ş: 'S',
    Ü: 'U',
  };
  return map[up] ?? up;
}

export function charToMorse(ch: string): string {
  const key = toMorseKey(ch);
  return MORSE_TABLE.find((m) => m.letter === key)?.code ?? '';
}

export function wordToMorseVisual(word: string): string {
  return Array.from(word)
    .map((ch) => formatMorse(charToMorse(ch)))
    .join('   ');
}

export function wordToMorseRaw(word: string): string {
  return Array.from(word)
    .map((ch) => charToMorse(ch))
    .join(' ');
}

export function formatMorse(code: string): string {
  return code.replace(/\./g, '·').replace(/-/g, '—');
}

export function caesarShiftText(text: string, shift: number): string {
  const len = TR_ALPHABET.length;
  const s = ((shift % len) + len) % len;
  return Array.from(text.toLocaleUpperCase('tr-TR'))
    .map((ch) => {
      const idx = TR_ALPHABET.indexOf(ch);
      return idx === -1 ? ch : TR_ALPHABET[(idx + s) % len];
    })
    .join('');
}
