export type TabId = 'files' | 'board' | 'interrogate' | 'cipher';

export type CaseId = string;

export type EraType = '1917' | '1784' | 'modern';

export type SymbolArtId = 'fan' | 'seal' | 'mole' | 'glove' | 'telegram' | 'letter' | 'tower' | 'receipt';

export interface EvidenceDoc {
  id: string;
  code: string;
  title: string;
  timestamp: string;
  summary: string;
  content: string;
  tag: 'Belge' | 'Rapor' | 'Kayıt' | 'Mektup' | 'Dekont' | 'Çizim';
  art?: SymbolArtId;
}

export interface BoardCard {
  id: string;
  kind: 'Kişi' | 'Saat' | 'Delil';
  label: string;
  detail: string;
  col: 0 | 1 | 2;
  row: 0 | 1 | 2;
}

export interface BoardLinkRule {
  id: string;
  from: string;
  to: string;
  note: string;
}

export interface InterrogationLine {
  id: string;
  speaker: 'Analist' | 'Şüpheli';
  text: string;
  contradictionDocId?: string;
  contradictionHint?: string;
  revealText?: string;
}

export interface PhoneMessage {
  id: string;
  sender: string;
  time: string;
  text: string;
  deleted?: boolean;
  revealsEvidenceId?: string;
}

export interface PhoneCall {
  id: string;
  who: string;
  time: string;
  duration: string;
  direction: 'Gelen' | 'Giden' | 'Cevapsız';
  note?: string;
}

export interface SymbolQuizItem {
  id: string;
  art: SymbolArtId;
  title: string;
  visualNote: string;
  correctMeaning: string;
  choices: string[];
}

export interface ArchiveCase {
  id: CaseId;
  numberLabel: string;
  eraLabel: string;
  era: EraType;
  title: string;
  subtitle: string;
  suspectName: string;
  suspectRole: string;
  location: string;
  briefing: string;
  docs: EvidenceDoc[];
  boardCards: BoardCard[];
  boardRules: BoardLinkRule[];
  interrogation: InterrogationLine[];
  cipherMode: 'caesar_morse' | 'symbols' | 'pin_trace';
  // Case 1 / 1917 style
  caesarPlain?: string;
  caesarShift?: number;
  caesarClue?: string;
  morseWord?: string;
  morseClue?: string;
  // Case 2 / 1784 style
  symbolItems?: SymbolQuizItem[];
  // Case 3 / modern style
  phoneMessages?: PhoneMessage[];
  phoneCalls?: PhoneCall[];
  phoneBankNote?: {
    iban: string;
    amount: string;
    date: string;
    refCode: string;
    recipient: string;
  };
  pinTarget?: string;
  pinClue?: string;
  closingVerdict: string;
}

export interface CaseProgress {
  discoveredDocs: string[];
  linkedRuleIds: string[];
  exposedLineIds: string[];
  cipherSolved: boolean;
  morseSolved?: boolean;
  completed: boolean;
  failed: boolean;
  mistakes: number;
  stress: number;
  reputation: number;
}

export interface ArchiveSave {
  activeCaseId: CaseId;
  muted: boolean;
  volume: number;
  cases: Record<string, CaseProgress>;
}
