import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  FileText,
  FolderOpen,
  KeyRound,
  LayoutGrid,
  MessageSquareWarning,
  RotateCcw,
  ShieldAlert,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ARCHIVE_CASES } from './archive/casesData';
import { archiveSfx } from './archive/sfx';
import {
  emptyCaseProgress,
  getCaseProgress,
  loadArchiveSave,
  persistArchiveSave,
} from './archive/storage';
import type {
  ArchiveCase,
  ArchiveSave,
  BoardLinkRule,
  CaseId,
  CaseProgress,
  TabId,
} from './archive/types';
import { CipherLab } from './components/CipherLab';
import { EvidenceBoard } from './components/EvidenceBoard';
import { MorseGuide } from './components/MorseGuide';
import { PulseGraph } from './components/PulseGraph';
import { SeizedPhoneView } from './components/SeizedPhoneView';
import { SymbolIllustration } from './components/SymbolIllustration';
import { OfflineIndicator, PWAInstallButton } from './pwa/PWAInstallButton';

const MAX_MISTAKES = 3;

function computeCasePercent(c: ArchiveCase, p: CaseProgress): number {
  const boardPct = p.linkedRuleIds.length / c.boardRules.length;
  const contradictable = c.interrogation.filter((l) => l.contradictionDocId).length;
  const liePct = p.exposedLineIds.length / Math.max(1, contradictable);
  const cipherPct =
    c.cipherMode === 'caesar_morse'
      ? (p.cipherSolved ? 0.5 : 0) + (p.morseSolved ? 0.5 : 0)
      : p.cipherSolved
        ? 1
        : 0;
  return Math.round(((boardPct + liePct + cipherPct) / 3) * 100);
}

export default function App() {
  const [save, setSave] = useState<ArchiveSave>(() => {
    const loaded = loadArchiveSave();
    archiveSfx.setMuted(loaded.muted);
    archiveSfx.setVolume(loaded.volume);
    return loaded;
  });

  const [screen, setScreen] = useState<'hub' | 'case'>('hub');
  const [eraFilter, setEraFilter] = useState<'all' | '1917' | '1784' | 'modern' | 'done'>('all');
  const [tab, setTab] = useState<TabId>('files');
  const [volumeOpen, setVolumeOpen] = useState(false);
  const [activeDocId, setActiveDocId] = useState<string | null>(null);
  const [presentingLineId, setPresentingLineId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  const activeCase = useMemo(
    () => ARCHIVE_CASES.find((c) => c.id === save.activeCaseId) ?? ARCHIVE_CASES[0],
    [save.activeCaseId],
  );
  const progress = getCaseProgress(save, activeCase.id);
  const pctDone = computeCasePercent(activeCase, progress);

  const flashToast = useCallback((kind: 'ok' | 'err', text: string) => {
    setToast({ kind, text });
    window.setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 3000);
  }, []);

  const updateSave = useCallback((updater: (prev: ArchiveSave) => ArchiveSave) => {
    setSave((prev) => {
      const next = updater(prev);
      persistArchiveSave(next);
      return next;
    });
  }, []);

  const updateCaseProgress = useCallback(
    (caseId: CaseId, updater: (p: CaseProgress, c: ArchiveCase) => CaseProgress) => {
      const c = ARCHIVE_CASES.find((x) => x.id === caseId) ?? ARCHIVE_CASES[0];
      updateSave((prev) => {
        const updated = updater(getCaseProgress(prev, caseId), c);
        const isDone = computeCasePercent(c, updated) >= 100 && !updated.failed;
        return {
          ...prev,
          cases: {
            ...prev.cases,
            [caseId]: {
              ...updated,
              completed: isDone || updated.completed,
            },
          },
        };
      });
    },
    [updateSave],
  );

  // Check victory toast
  useEffect(() => {
    if (screen === 'case' && progress.completed && !progress.failed) {
      archiveSfx.playSuccess();
    }
  }, [progress.completed, progress.failed, screen]);

  const registerMistake = (reason: string) => {
    archiveSfx.playAlarm();
    flashToast('err', reason);
    updateCaseProgress(activeCase.id, (p) => {
      const nextMistakes = Math.min(MAX_MISTAKES, p.mistakes + 1);
      return {
        ...p,
        mistakes: nextMistakes,
        reputation: Math.max(0, p.reputation - 20),
        stress: Math.max(20, p.stress - 5),
        failed: nextMistakes >= MAX_MISTAKES,
      };
    });
  };

  const openCase = (id: CaseId) => {
    archiveSfx.unlock();
    archiveSfx.playPaperFlip();
    setVolumeOpen(false);
    setActiveDocId(null);
    setPresentingLineId(null);
    updateSave((prev) => ({ ...prev, activeCaseId: id }));
    setTab('files');
    setScreen('case');
  };

  const restartCase = (id: CaseId) => {
    archiveSfx.unlock();
    archiveSfx.playPaperFlip();
    setPresentingLineId(null);
    setActiveDocId(null);
    updateSave((prev) => ({
      ...prev,
      cases: {
        ...prev.cases,
        [id]: emptyCaseProgress(),
      },
    }));
  };

  // Dynamic deleted-SMS evidence ID for modern cases
  const deletedEvidenceId = useMemo(
    () => activeCase.phoneMessages?.find((m) => m.deleted)?.revealsEvidenceId ?? null,
    [activeCase.phoneMessages],
  );

  // Visible docs (hide unrecovered deleted SMS until discovered in phone trash)
  const visibleDocs = useMemo(
    () =>
      activeCase.docs.filter(
        (d) => d.id !== deletedEvidenceId || progress.discoveredDocs.includes(d.id),
      ),
    [activeCase.docs, deletedEvidenceId, progress.discoveredDocs],
  );

  const selectedDoc = visibleDocs.find((d) => d.id === activeDocId) ?? null;

  const handlePresentEvidence = (docId: string) => {
    if (!presentingLineId) return;
    const line = activeCase.interrogation.find((l) => l.id === presentingLineId);
    if (!line) return;
    archiveSfx.unlock();
    if (line.contradictionDocId === docId) {
      archiveSfx.playSuccess();
      archiveSfx.playHeartbeat();
      flashToast('ok', 'Çelişki yakalandı! Şüphelinin nabzı yükseldi.');
      updateCaseProgress(activeCase.id, (p) => ({
        ...p,
        exposedLineIds: p.exposedLineIds.includes(line.id)
          ? p.exposedLineIds
          : [...p.exposedLineIds, line.id],
        stress: Math.min(98, p.stress + 32),
      }));
    } else {
      registerMistake('Yanlış kanıt gösterdin! Güvenilirlik düştü.');
    }
    setPresentingLineId(null);
  };

  const VolumeButton = (
    <div className="relative">
      <button
        type="button"
        onClick={() => setVolumeOpen((v) => !v)}
        aria-label="Ses ayarı"
        className="min-h-[42px] min-w-[42px] px-2 flex items-center justify-center gap-1 rounded-lg bg-[#18201b] border border-[#2c3a32] text-[#cbd8ce] cursor-pointer"
      >
        {save.muted || save.volume === 0 ? <VolumeX size={17} /> : <Volume2 size={17} />}
        <span className="text-[11px] font-mono hidden sm:inline">
          {save.muted ? '0%' : `${Math.round(save.volume * 100)}%`}
        </span>
      </button>
      {volumeOpen && (
        <div className="absolute right-0 top-12 z-50 w-56 p-3 rounded-lg bg-[#151c18] border border-[#34443b] shadow-2xl space-y-2.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-[#dce6de]">Ses Seviyesi</span>
            <span className="text-[#f5b342]">
              {save.muted ? 'Kapalı' : `%${Math.round(save.volume * 100)}`}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={save.muted ? 0 : save.volume}
            onChange={(e) => {
              const v = Number(e.target.value);
              archiveSfx.unlock();
              archiveSfx.setVolume(v);
              archiveSfx.setMuted(false);
              updateSave((prev) => ({ ...prev, volume: v, muted: false }));
            }}
            className="w-full h-7 accent-[#f5b342]"
          />
          <button
            type="button"
            onClick={() => {
              archiveSfx.unlock();
              const nm = !save.muted;
              archiveSfx.setMuted(nm);
              updateSave((prev) => ({ ...prev, muted: nm }));
            }}
            className="w-full min-h-[38px] rounded bg-[#222c26] border border-[#334138] text-xs font-semibold text-[#f2f5f2] cursor-pointer"
          >
            {save.muted ? 'Sesi Aç' : 'Sessize Al'}
          </button>
        </div>
      )}
    </div>
  );

  // HUB / CASE SELECT SCREEN
  if (screen === 'hub') {
    const solvedTotal = ARCHIVE_CASES.filter((c) => getCaseProgress(save, c.id).completed).length;
    const filteredCases = ARCHIVE_CASES.filter((c) => {
      if (eraFilter === 'all') return true;
      if (eraFilter === 'done') return getCaseProgress(save, c.id).completed;
      return c.era === eraFilter;
    });
    const nextCase =
      ARCHIVE_CASES.find((c) => !getCaseProgress(save, c.id).completed) ?? ARCHIVE_CASES[0];

    return (
      <div className="min-h-[100dvh] h-[100dvh] bg-[#0d110f] text-[#eef3ef] flex flex-col overflow-hidden">
        <OfflineIndicator />

        <header className="h-14 shrink-0 px-4 border-b border-[#222d26] bg-[#121714] flex items-center justify-between gap-2">
          <div className="font-mono font-bold text-base tracking-wider text-[#f5b342] whitespace-nowrap">
            GÖLGE ARŞİV
          </div>
          <div className="flex items-center gap-2">
            <PWAInstallButton />
            {VolumeButton}
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-4 py-5">
          <div className="max-w-lg mx-auto space-y-4">
            <div className="space-y-2">
              <div className="text-xs font-mono text-[#4ade80]">
                ÇEVRİMDIŞI İSTİHBARAT TERMİNALİ · {solvedTotal}/{ARCHIVE_CASES.length} DOSYA KAPALI
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-[#f4f7f4]">
                Gizli Vaka Arşivi
              </h1>
              <p className="text-sm text-[#b2c2b7] leading-relaxed">
                Toplam <strong>50 vaka</strong>: eski dönem telgraf/Mors dosyaları, 18. yüzyıl sembolleri ve günümüz telefon/baz istasyonu takibi.
              </p>
              <button
                type="button"
                onClick={() => openCase(nextCase.id)}
                className="w-full min-h-[48px] mt-1 rounded-lg bg-[#f5b342] hover:bg-[#ffc15c] text-[#141714] font-bold text-sm cursor-pointer"
              >
                Sıradaki Vakaya Geç ({nextCase.numberLabel} · {nextCase.title})
              </button>
            </div>

            {/* Era Filter Buttons */}
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['all', `Tümü (${ARCHIVE_CASES.length})`],
                  ['1917', 'Eski Dönem'],
                  ['1784', '18. Yüzyıl'],
                  ['modern', 'Modern'],
                  ['done', `Kapalı (${solvedTotal})`],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setEraFilter(key)}
                  className={`min-h-[38px] px-3 rounded-lg border text-xs font-semibold cursor-pointer whitespace-nowrap ${
                    eraFilter === key
                      ? 'bg-[#f5b342] border-[#f5b342] text-[#141714]'
                      : 'bg-[#141a16] border-[#2c3a32] text-[#c5d2c9] hover:border-[#f5b342]/60'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* 50 Case Cards */}
            <div className="space-y-2.5">
              {filteredCases.length === 0 && (
                <div className="p-6 text-center rounded-xl bg-[#141a16] border border-[#2c3a32] text-xs text-[#9eb0a3]">
                  Henüz kapatılmış dosya yok.
                </div>
              )}
              {filteredCases.map((c) => {
                const cp = getCaseProgress(save, c.id);
                const pct = computeCasePercent(c, cp);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => openCase(c.id)}
                    className="w-full text-left p-3.5 rounded-xl bg-[#141a16] hover:bg-[#19211c] border border-[#2c3a32] hover:border-[#f5b342] transition-colors cursor-pointer space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                      <span className="text-[#f5b342]">{c.numberLabel} · {c.eraLabel}</span>
                      <span
                        className={
                          cp.completed
                            ? 'text-[#4ade80]'
                            : cp.failed
                              ? 'text-[#ef4444]'
                              : 'text-[#9eb0a3]'
                        }
                      >
                        {cp.completed ? 'KAPATILDI' : cp.failed ? 'BAŞARISIZ' : `%${pct}`}
                      </span>
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-[#f4f7f4]">{c.title}</h2>
                      <p className="text-xs text-[#a9b8ad] mt-0.5">{c.subtitle}</p>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#222c26] overflow-hidden">
                      <div
                        className={`h-full ${cp.completed ? 'bg-[#4ade80]' : 'bg-[#f5b342]'}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Standalone Morse Guide always accessible from Home */}
            <MorseGuide defaultOpen={false} />

            <p className="text-center text-[11px] font-mono text-[#7c8e82] pb-4">
              Dış bağlantı yok · İlerleme telefona otomatik kaydedilir
            </p>
          </div>
        </main>
      </div>
    );
  }

  // ACTIVE CASE TERMINAL
  const tabs: Array<{ id: TabId; label: string; icon: React.FC<{ size?: number }>; done: boolean }> = [
    {
      id: 'files',
      label: 'Dosyalar',
      icon: FolderOpen,
      done: !deletedEvidenceId || progress.discoveredDocs.includes(deletedEvidenceId),
    },
    {
      id: 'board',
      label: 'Kanıt Panosu',
      icon: LayoutGrid,
      done: progress.linkedRuleIds.length === activeCase.boardRules.length,
    },
    {
      id: 'interrogate',
      label: 'Sorgu',
      icon: MessageSquareWarning,
      done:
        progress.exposedLineIds.length ===
        activeCase.interrogation.filter((l) => l.contradictionDocId).length,
    },
    {
      id: 'cipher',
      label: 'Şifre Çözücü',
      icon: KeyRound,
      done:
        activeCase.cipherMode === 'caesar_morse'
          ? Boolean(progress.cipherSolved && progress.morseSolved)
          : progress.cipherSolved,
    },
  ];

  return (
    <div className="min-h-[100dvh] h-[100dvh] bg-[#0d110f] text-[#eef3ef] flex flex-col overflow-hidden">
      <OfflineIndicator />

      {/* Compact Top Status Header */}
      <header className="shrink-0 px-3 py-2 border-b border-[#222d26] bg-[#121714] flex items-center justify-between gap-2 relative z-30">
        <button
          type="button"
          onClick={() => {
            archiveSfx.stopMorse();
            setScreen('hub');
          }}
          className="min-h-[42px] min-w-[42px] -ml-1 flex items-center justify-center text-[#c9d6cc] hover:text-white cursor-pointer"
          aria-label="Vaka listesine dön"
        >
          <ArrowLeft size={19} />
        </button>

        <div className="flex-1 min-w-0">
          <div className="text-sm font-bold font-mono text-[#f5b342] truncate">
            {activeCase.numberLabel} · {activeCase.title}
          </div>
          <div className="flex items-center gap-2 text-[11px] font-mono text-[#b3c2b7]">
            <span className={progress.mistakes >= 2 ? 'text-[#ef4444]' : ''}>
              Dikkat {progress.mistakes}/{MAX_MISTAKES}
            </span>
            <span>·</span>
            <span>İtibar {progress.reputation}</span>
            <span>·</span>
            <span className="text-[#4ade80]">%{pctDone}</span>
          </div>
        </div>

        {VolumeButton}
      </header>

      {/* Main Scrollable Content Area */}
      <main className="flex-1 overflow-y-auto px-3.5 py-4">
        <div className="max-w-lg mx-auto space-y-4 pb-6">
          {/* Failure Banner */}
          {progress.failed && (
            <div className="p-4 rounded-xl bg-[#241313] border border-[#ef4444] space-y-3 text-center">
              <ShieldAlert size={30} className="mx-auto text-[#ef4444]" />
              <h2 className="text-lg font-bold text-[#ff9999]">GÖREV BAŞARISIZ</h2>
              <p className="text-xs text-[#f0d1d1]">
                Dikkat barı 3/3 oldu. Şüpheli şüphelendi ve delilleri yok etti.
              </p>
              <button
                type="button"
                onClick={() => restartCase(activeCase.id)}
                className="w-full min-h-[46px] rounded-lg bg-[#ef4444] text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw size={16} /> Vakayı Baştan Al
              </button>
            </div>
          )}

          {/* Victory Banner */}
          {progress.completed && !progress.failed && (
            <div className="p-4 rounded-xl bg-[#112218] border border-[#4ade80] space-y-2.5 text-center">
              <div className="font-mono text-xs text-[#4ade80] font-bold tracking-widest">
                DOSYA KAPATILDI
              </div>
              <p className="text-sm text-[#e1f7e9] leading-relaxed">
                {activeCase.closingVerdict}
              </p>
              <div className="flex gap-2 pt-1">
                {ARCHIVE_CASES.findIndex((c) => c.id === activeCase.id) < ARCHIVE_CASES.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      const nextIdx = ARCHIVE_CASES.findIndex((c) => c.id === activeCase.id) + 1;
                      openCase(ARCHIVE_CASES[nextIdx].id);
                    }}
                    className="flex-1 min-h-[44px] rounded-lg bg-[#4ade80] text-[#0c140e] font-bold text-xs cursor-pointer"
                  >
                    Sonraki Vaka
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setScreen('hub')}
                    className="flex-1 min-h-[44px] rounded-lg bg-[#4ade80] text-[#0c140e] font-bold text-xs cursor-pointer"
                  >
                    Tüm Dosyalar
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => restartCase(activeCase.id)}
                  className="min-h-[44px] px-3.5 rounded-lg bg-[#1d2a22] border border-[#3a4f42] text-xs text-[#eef3ef] cursor-pointer"
                >
                  Tekrar
                </button>
              </div>
            </div>
          )}

          {/* Toast Notification */}
          {toast && (
            <div
              role="status"
              className={`px-3.5 py-2.5 rounded-lg border text-xs font-medium flex items-center gap-2 ${
                toast.kind === 'ok'
                  ? 'bg-[#132419] border-[#4ade80]/50 text-[#9cf0bb]'
                  : 'bg-[#281515] border-[#ef4444]/50 text-[#fca5a5]'
              }`}
            >
              {toast.kind === 'ok' ? <Check size={15} /> : <AlertTriangle size={15} />}
              <span>{toast.text}</span>
            </div>
          )}

          {/* TAB 1: DOSYALAR */}
          {tab === 'files' && (
            <div className="space-y-3.5">
              <div className="p-3.5 rounded-xl bg-[#141a16] border border-[#2c3a32] space-y-1.5">
                <div className="text-[11px] font-mono text-[#f5b342]">
                  {activeCase.eraLabel} · {activeCase.location}
                </div>
                <p className="text-xs text-[#d6dfd8] leading-relaxed">{activeCase.briefing}</p>
                <div className="text-[11px] font-mono text-[#9eb0a3] pt-1">
                  Şüpheli: <strong className="text-[#eef3ef]">{activeCase.suspectName}</strong> ({activeCase.suspectRole})
                </div>
              </div>

              {/* Modern Cases Seized Phone */}
              {activeCase.cipherMode === 'pin_trace' && activeCase.phoneMessages && activeCase.phoneCalls && activeCase.phoneBankNote && deletedEvidenceId && (
                <SeizedPhoneView
                  key={activeCase.id}
                  messages={activeCase.phoneMessages}
                  calls={activeCase.phoneCalls}
                  bankNote={activeCase.phoneBankNote}
                  recoveredDeleted={progress.discoveredDocs.includes(deletedEvidenceId)}
                  onRecoverDeleted={() => {
                    archiveSfx.playSuccess();
                    flashToast('ok', 'Silinmiş SMS kurtarıldı ve Dosyalara eklendi!');
                    updateCaseProgress(activeCase.id, (p) => ({
                      ...p,
                      discoveredDocs: p.discoveredDocs.includes(deletedEvidenceId)
                        ? p.discoveredDocs
                        : [...p.discoveredDocs, deletedEvidenceId],
                    }));
                  }}
                />
              )}

              {/* Evidence Dossier List */}
              <div className="space-y-2.5">
                <div className="text-xs font-mono text-[#9eb0a3]">
                  ARŞİV BELGELERİ ({visibleDocs.length})
                </div>
                {visibleDocs.map((doc) => {
                  const isOpen = selectedDoc?.id === doc.id;
                  return (
                    <div
                      key={doc.id}
                      className="rounded-xl bg-[#141a16] border border-[#2c3a32] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          archiveSfx.unlock();
                          archiveSfx.playPaperFlip();
                          setActiveDocId(isOpen ? null : doc.id);
                        }}
                        className="w-full p-3.5 text-left flex items-start justify-between gap-2 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="text-[10px] font-mono text-[#f5b342]">
                            {doc.code} · {doc.timestamp}
                          </div>
                          <div className="text-sm font-bold text-[#f2f5f2] mt-0.5">
                            {doc.title}
                          </div>
                          <div className="text-xs text-[#a8b6ac] mt-0.5">{doc.summary}</div>
                        </div>
                        <FileText size={16} className="text-[#4ade80] shrink-0 mt-1" />
                      </button>

                      {isOpen && (
                        <div className="px-3.5 pb-3.5 pt-2 border-t border-[#222d26] space-y-2.5">
                          {doc.art && <SymbolIllustration art={doc.art} className="w-full h-28" />}
                          <p className="text-xs font-mono text-[#dce6de] leading-relaxed bg-[#0e1310] p-2.5 rounded border border-[#232f27]">
                            {doc.content}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {activeCase.cipherMode === 'caesar_morse' && <MorseGuide defaultOpen={false} />}
            </div>
          )}

          {/* TAB 2: KANIT PANOSU */}
          {tab === 'board' && (
            <EvidenceBoard
              key={activeCase.id}
              cards={activeCase.boardCards}
              rules={activeCase.boardRules}
              linkedRuleIds={progress.linkedRuleIds}
              onValidLink={(rule: BoardLinkRule) => {
                archiveSfx.unlock();
                archiveSfx.playSnapLink();
                flashToast('ok', `İp bağlandı: ${rule.note}`);
                updateCaseProgress(activeCase.id, (p) => ({
                  ...p,
                  linkedRuleIds: [...p.linkedRuleIds, rule.id],
                  stress: Math.min(98, p.stress + 8),
                }));
              }}
              onWrongLink={() => {
                registerMistake('Yanlış bağlantı! İki kart birbiriyle örtüşmüyor.');
              }}
            />
          )}

          {/* TAB 3: SORGU */}
          {tab === 'interrogate' && (
            <div className="space-y-3.5">
              {/* Live ECG Pulse & Stress Meter */}
              <div className="p-3 rounded-xl bg-[#141a16] border border-[#2c3a32] space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#f2f5f2]">
                    {activeCase.suspectName} · Nabız / Stres
                  </span>
                  <span
                    className={
                      progress.stress >= 72
                        ? 'text-[#ef4444] font-bold'
                        : 'text-[#f5b342] font-bold'
                    }
                  >
                    %{progress.stress}
                  </span>
                </div>
                <PulseGraph stress={progress.stress} />
              </div>

              {/* Interrogation Transcript */}
              <div className="space-y-2.5">
                {activeCase.interrogation.map((line) => {
                  const isSuspect = line.speaker === 'Şüpheli';
                  const exposed = progress.exposedLineIds.includes(line.id);
                  const canChallenge = isSuspect && Boolean(line.contradictionDocId) && !exposed && !progress.failed;
                  return (
                    <div
                      key={line.id}
                      className={`p-3.5 rounded-xl border space-y-2 ${
                        exposed
                          ? 'bg-[#132219] border-[#4ade80]/50'
                          : isSuspect
                            ? 'bg-[#171d19] border-[#303d35]'
                            : 'bg-[#111513] border-[#222a25]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className={isSuspect ? 'text-[#f5b342]' : 'text-[#4ade80]'}>
                          {line.speaker.toUpperCase()}
                        </span>
                        {exposed && <span className="text-[#4ade80]">YALAN ÇÜRÜTÜLDÜ</span>}
                      </div>
                      <p className="text-sm text-[#eef3ef] leading-relaxed">“{line.text}”</p>

                      {exposed && line.revealText && (
                        <div className="p-2.5 rounded-md bg-[#0f1a13] border border-[#2c4a36] text-xs font-mono text-[#a7f3c0]">
                          İtiraf: “{line.revealText}”
                        </div>
                      )}

                      {canChallenge && (
                        <button
                          type="button"
                          onClick={() => {
                            archiveSfx.unlock();
                            archiveSfx.playTypeClick();
                            setPresentingLineId(line.id);
                          }}
                          className="w-full min-h-[42px] rounded-lg bg-[#241f14] hover:bg-[#302819] border border-[#f5b342]/60 text-xs font-bold text-[#f5b342] cursor-pointer"
                        >
                          Çelişki Yakala → Kanıt Göster
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: ŞİFRE ÇÖZÜCÜ */}
          {tab === 'cipher' && (
            <CipherLab
              key={activeCase.id}
              activeCase={activeCase}
              progress={progress}
              onCaesarSolved={() => {
                archiveSfx.playSuccess();
                flashToast('ok', 'Sezar telgraf şifresi çözüldü!');
                updateCaseProgress(activeCase.id, (p) => ({
                  ...p,
                  cipherSolved: true,
                  stress: Math.min(98, p.stress + 10),
                }));
              }}
              onMorseSolved={() => {
                archiveSfx.playSuccess();
                flashToast('ok', 'Mors kelimesi başarıyla çözüldü!');
                updateCaseProgress(activeCase.id, (p) => ({
                  ...p,
                  morseSolved: true,
                  stress: Math.min(98, p.stress + 10),
                }));
              }}
              onCipherSolved={() => {
                archiveSfx.playSuccess();
                flashToast('ok', 'Şifre başarıyla kırıldı!');
                updateCaseProgress(activeCase.id, (p) => ({
                  ...p,
                  cipherSolved: true,
                  stress: Math.min(98, p.stress + 14),
                }));
              }}
              onWrongAttempt={(msg) => registerMistake(msg)}
            />
          )}
        </div>
      </main>

      {/* Evidence Picker Drawer for Interrogation */}
      {presentingLineId && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-end sm:items-center justify-center p-3">
          <div className="w-full max-w-md rounded-xl bg-[#141a16] border border-[#f5b342]/60 p-4 space-y-3 max-h-[80dvh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#f5b342]">Hangi Kanıtı Göstereceksin?</h3>
              <button
                type="button"
                onClick={() => setPresentingLineId(null)}
                className="text-xs font-mono text-[#a8b6ac] min-h-[36px] px-2 cursor-pointer"
              >
                Vazgeç
              </button>
            </div>
            <div className="space-y-2">
              {visibleDocs.map((doc) => (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => handlePresentEvidence(doc.id)}
                  className="w-full p-3 rounded-lg bg-[#0f1411] hover:bg-[#1a221d] border border-[#2d3b32] text-left cursor-pointer"
                >
                  <div className="text-[10px] font-mono text-[#4ade80]">
                    {doc.code} · {doc.timestamp}
                  </div>
                  <div className="text-sm font-bold text-[#f2f5f2]">{doc.title}</div>
                  <div className="text-xs text-[#a8b6ac]">{doc.summary}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Large One-Hand Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Ana sekmeler"
        className="shrink-0 grid grid-cols-4 border-t border-[#26322a] bg-[#111613] pb-[env(safe-area-inset-bottom)]"
      >
        {tabs.map((t) => {
          const active = tab === t.id;
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                archiveSfx.unlock();
                archiveSfx.playTypeClick();
                setTab(t.id);
              }}
              className={`min-h-[62px] px-1 py-2 flex flex-col items-center justify-center gap-1 text-[10px] font-semibold transition-colors cursor-pointer ${
                active
                  ? 'text-[#f5b342] bg-[#18201b]'
                  : t.done
                    ? 'text-[#4ade80]'
                    : 'text-[#8e9f93] hover:text-white'
              }`}
            >
              <Icon size={19} />
              <span className="whitespace-nowrap">{t.done ? `✓ ${t.label}` : t.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
