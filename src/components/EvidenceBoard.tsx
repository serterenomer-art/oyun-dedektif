import React, { useState } from 'react';
import { Check, Link2 } from 'lucide-react';
import type { BoardCard, BoardLinkRule } from '../archive/types';

interface EvidenceBoardProps {
  cards: BoardCard[];
  rules: BoardLinkRule[];
  linkedRuleIds: string[];
  onValidLink: (rule: BoardLinkRule) => void;
  onWrongLink: () => void;
}

const CARD_POS: Record<string, { x: number; y: number }> = {
  '0-0': { x: 18, y: 26 },
  '1-0': { x: 50, y: 26 },
  '2-0': { x: 82, y: 26 },
  '0-1': { x: 26, y: 74 },
  '1-1': { x: 50, y: 74 },
  '2-1': { x: 74, y: 74 },
};

export const EvidenceBoard: React.FC<EvidenceBoardProps> = ({
  cards,
  rules,
  linkedRuleIds,
  onValidLink,
  onWrongLink,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [message, setMessage] = useState<string>(
    'İki kartı kırmızı iple bağlamak için önce bir karta, sonra eşleşen diğer karta dokun.',
  );

  const getCoord = (card: BoardCard) =>
    CARD_POS[`${card.col}-${card.row}`] ?? { x: 50, y: 50 };

  const handleCardTap = (cardId: string) => {
    if (!selectedId) {
      setSelectedId(cardId);
      setMessage('Şimdi bu kartla bağlantılı ikinci kartı seç.');
      return;
    }
    if (selectedId === cardId) {
      setSelectedId(null);
      setMessage('Seçim iptal edildi.');
      return;
    }

    const match = rules.find(
      (r) =>
        (r.from === selectedId && r.to === cardId) ||
        (r.to === selectedId && r.from === cardId),
    );

    if (match) {
      if (linkedRuleIds.includes(match.id)) {
        setMessage('Bu iki kart zaten kırmızı iple bağlı.');
      } else {
        onValidLink(match);
        setMessage(`Bağlantı kuruldu: ${match.note}`);
      }
      setSelectedId(null);
    } else {
      onWrongLink();
      setMessage('Bu iki kart arasında doğrudan bağlantı yok! Dikkat barı arttı.');
      setSelectedId(null);
    }
  };

  return (
    <div className="space-y-3.5">
      <div className="p-3 rounded-lg bg-[#141a16] border border-[#2a342d] text-xs text-[#d6dfd8] flex items-start gap-2">
        <Link2 size={15} className="text-[#ef4444] shrink-0 mt-0.5" />
        <span>{message}</span>
      </div>

      {/* Digital corkboard with SVG red strings */}
      <div className="relative w-full h-[300px] sm:h-[320px] rounded-xl bg-[#181612] border border-[#3a3327] overflow-hidden">
        {/* Subtle grid lines */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(#6e5e46 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />

        {/* SVG Red Threads */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          {rules
            .filter((r) => linkedRuleIds.includes(r.id))
            .map((r) => {
              const a = cards.find((c) => c.id === r.from);
              const b = cards.find((c) => c.id === r.to);
              if (!a || !b) return null;
              const pa = getCoord(a);
              const pb = getCoord(b);
              return (
                <line
                  key={r.id}
                  x1={pa.x}
                  y1={pa.y}
                  x2={pb.x}
                  y2={pb.y}
                  stroke="#ef4444"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              );
            })}
        </svg>

        {/* Tappable Cards */}
        {cards.map((card) => {
          const pos = getCoord(card);
          const isSelected = selectedId === card.id;
          const isConnected = rules.some(
            (r) =>
              linkedRuleIds.includes(r.id) &&
              (r.from === card.id || r.to === card.id),
          );
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => handleCardTap(card.id)}
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className={`absolute w-[31%] max-w-[138px] min-h-[78px] p-2 rounded-lg border text-center transition-all cursor-pointer flex flex-col items-center justify-center ${
                isSelected
                  ? 'bg-[#2a2315] border-[#f5b342] scale-105 z-20'
                  : isConnected
                    ? 'bg-[#201918] border-[#ef4444]/80 z-10'
                    : 'bg-[#1c221e] border-[#38443c] hover:border-[#f5b342]/70 z-10'
              }`}
            >
              {/* Pin dot */}
              <span
                className={`w-2.5 h-2.5 rounded-full mb-1 border border-black/40 ${
                  isSelected
                    ? 'bg-[#f5b342]'
                    : isConnected
                      ? 'bg-[#ef4444]'
                      : 'bg-[#7d8f82]'
                }`}
              />
              <span className="text-[9px] font-mono text-[#9eb0a3]">{card.kind}</span>
              <span className="text-[11px] font-bold text-[#f2f5f2] leading-tight mt-0.5">
                {card.label}
              </span>
              <span className="text-[9px] text-[#b4c1b7] leading-tight mt-0.5">
                {card.detail}
              </span>
            </button>
          );
        })}
      </div>

      {/* Checklist of board connections */}
      <div className="space-y-1.5">
        <div className="text-xs font-mono text-[#9eb0a3]">
          Kurulan Bağlantılar: {linkedRuleIds.length}/{rules.length}
        </div>
        {rules.map((r) => {
          const done = linkedRuleIds.includes(r.id);
          return (
            <div
              key={r.id}
              className={`px-3 py-2 rounded-md border text-xs flex items-center gap-2 ${
                done
                  ? 'bg-[#15241b] border-[#4ade80]/40 text-[#9cf0bb]'
                  : 'bg-[#141916] border-[#253028] text-[#849489]'
              }`}
            >
              {done ? <Check size={14} /> : <span className="font-mono">•</span>}
              <span>
                {done ? r.note : 'İki ilgili kartı kırmızı iple bağlayarak aç.'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
