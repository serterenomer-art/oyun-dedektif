import type { ArchiveSave, CaseProgress } from './types';

const SAVE_KEY = 'golge_arsiv_save_v1';

export function emptyCaseProgress(): CaseProgress {
  return {
    discoveredDocs: [],
    linkedRuleIds: [],
    exposedLineIds: [],
    cipherSolved: false,
    morseSolved: false,
    completed: false,
    failed: false,
    mistakes: 0,
    stress: 26,
    reputation: 100,
  };
}

export function getCaseProgress(save: ArchiveSave, caseId: string): CaseProgress {
  return save.cases[caseId] ?? emptyCaseProgress();
}

export function createDefaultSave(): ArchiveSave {
  return {
    activeCaseId: 'vaka-1',
    muted: false,
    volume: 0.6,
    cases: {
      'vaka-1': emptyCaseProgress(),
    },
  };
}

export function loadArchiveSave(): ArchiveSave {
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) return createDefaultSave();
    const parsed = JSON.parse(raw) as Partial<ArchiveSave>;
    const cases: Record<string, CaseProgress> = {};
    if (parsed.cases && typeof parsed.cases === 'object') {
      Object.entries(parsed.cases).forEach(([id, c]) => {
        if (c && typeof c === 'object') {
          cases[id] = {
            ...emptyCaseProgress(),
            ...c,
            discoveredDocs: Array.isArray(c.discoveredDocs) ? c.discoveredDocs : [],
            linkedRuleIds: Array.isArray(c.linkedRuleIds) ? c.linkedRuleIds : [],
            exposedLineIds: Array.isArray(c.exposedLineIds) ? c.exposedLineIds : [],
          };
        }
      });
    }
    return {
      activeCaseId:
        typeof parsed.activeCaseId === 'string' && parsed.activeCaseId.startsWith('vaka-')
          ? parsed.activeCaseId
          : 'vaka-1',
      muted: Boolean(parsed.muted),
      volume: typeof parsed.volume === 'number' ? Math.min(1, Math.max(0, parsed.volume)) : 0.6,
      cases,
    };
  } catch {
    return createDefaultSave();
  }
}

export function persistArchiveSave(save: ArchiveSave): void {
  try {
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  } catch {
    /* ignore quota errors */
  }
}
