import React from 'react';
import type { SymbolArtId } from '../archive/types';

interface SymbolIllustrationProps {
  art: SymbolArtId;
  className?: string;
}

export const SymbolIllustration: React.FC<SymbolIllustrationProps> = ({
  art,
  className = 'w-full h-28',
}) => {
  return (
    <svg
      viewBox="0 0 180 110"
      className={`${className} rounded-md bg-[#111613] border border-[#2a332d]`}
      role="img"
      aria-label={art}
    >
      {art === 'fan' && (
        <g transform="translate(90,92)">
          <path d="M-70,-12 A72,72 0 0,1 70,-12 L0,0 Z" fill="#8f2424" stroke="#f5b342" strokeWidth="2" />
          <line x1="0" y1="0" x2="-58" y2="-38" stroke="#f5b342" strokeWidth="1.4" opacity="0.8" />
          <line x1="0" y1="0" x2="-35" y2="-58" stroke="#f5b342" strokeWidth="1.4" opacity="0.8" />
          <line x1="0" y1="0" x2="0" y2="-70" stroke="#f5b342" strokeWidth="1.4" opacity="0.8" />
          <line x1="0" y1="0" x2="35" y2="-58" stroke="#f5b342" strokeWidth="1.4" opacity="0.8" />
          <line x1="0" y1="0" x2="58" y2="-38" stroke="#f5b342" strokeWidth="1.4" opacity="0.8" />
          <circle cx="0" cy="0" r="6" fill="#f5b342" />
          <text x="0" y="-76" textAnchor="middle" fill="#cbd5cb" fontSize="8" fontFamily="monospace">
            SOL OMUZ · AÇIK
          </text>
        </g>
      )}

      {art === 'seal' && (
        <g transform="translate(90,55)">
          <rect x="-56" y="-32" width="112" height="64" rx="4" fill="#23211b" stroke="#6b6251" strokeWidth="1.5" />
          <path d="M-56,-32 L0,6 L56,-32" fill="none" stroke="#6b6251" strokeWidth="1.5" />
          <circle cx="0" cy="6" r="22" fill="#991f1f" stroke="#d97757" strokeWidth="2" />
          <path d="M-7,1 A9,9 0 1,1 7,1 A6,6 0 1,0 -7,1 Z" fill="#f5b342" />
          <path d="M-20,-6 L-4,4 L6,18 L14,24" fill="none" stroke="#111613" strokeWidth="2.5" strokeLinecap="round" />
          <text x="0" y="46" textAnchor="middle" fill="#f59e0b" fontSize="8" fontFamily="monospace">
            KENARDA ÇATLAK İZİ
          </text>
        </g>
      )}

      {art === 'mole' && (
        <g transform="translate(90,55)">
          <ellipse cx="0" cy="-2" rx="28" ry="36" fill="#2b2620" stroke="#9b8b72" strokeWidth="1.8" />
          <circle cx="-10" cy="-10" r="2.5" fill="#9b8b72" />
          <circle cx="10" cy="-10" r="2.5" fill="#9b8b72" />
          <path d="M0,-6 L-2,6 L3,6" fill="none" stroke="#9b8b72" strokeWidth="1.5" />
          <path d="M-9,18 Q0,22 9,18" fill="none" stroke="#9b8b72" strokeWidth="1.6" />
          <circle cx="-14" cy="4" r="4" fill="#f59e0b" opacity="0.25" />
          <circle cx="-14" cy="4" r="2.6" fill="#0d0f0d" stroke="#f5b342" strokeWidth="1" />
          <line x1="-18" y1="4" x2="-46" y2="-6" stroke="#f5b342" strokeWidth="1" strokeDasharray="3 2" />
          <text x="-50" y="-10" textAnchor="end" fill="#f5b342" fontSize="7.5" fontFamily="monospace">
            SOL
          </text>
          <text x="0" y="47" textAnchor="middle" fill="#cbd5cb" fontSize="8" fontFamily="monospace">
            SOL YANAK · SİYAH BEN
          </text>
        </g>
      )}

      {art === 'glove' && (
        <g transform="translate(90,58)">
          <path
            d="M-24,26 L-24,-14 C-24,-20 -16,-20 -16,-14 L-16,-4 L-12,-4 L-12,-28 C-12,-34 -3,-34 -3,-28 L-3,-6 L1,-6 L1,-30 C1,-36 10,-36 10,-30 L10,-6 L14,-6 L14,-22 C14,-28 22,-28 22,-22 L22,12 C22,22 14,30 2,30 L-12,30 C-19,30 -24,28 -24,26 Z"
            fill="#1f2321"
            stroke="#9ca3af"
            strokeWidth="1.6"
          />
          <rect x="-13" y="-16" width="11" height="5" rx="2" fill="#f5b342" />
          <circle cx="-7.5" cy="-18" r="3" fill="#ef4444" stroke="#f5b342" strokeWidth="1" />
          <text x="0" y="44" textAnchor="middle" fill="#f5b342" fontSize="8" fontFamily="monospace">
            ELDİVEN + ALTIN YÜZÜK
          </text>
        </g>
      )}

      {art === 'telegram' && (
        <g transform="translate(90,55)">
          <rect x="-66" y="-32" width="132" height="64" rx="4" fill="#1e221b" stroke="#9b8b72" strokeWidth="1.5" />
          <line x1="-52" y1="-16" x2="52" y2="-16" stroke="#f5b342" strokeWidth="2" strokeDasharray="4 4 14 4" />
          <line x1="-52" y1="0" x2="40" y2="0" stroke="#4ade80" strokeWidth="2" strokeDasharray="12 4 4 4" />
          <line x1="-52" y1="16" x2="28" y2="16" stroke="#f5b342" strokeWidth="2" strokeDasharray="6 4 6 4" />
          <text x="0" y="-38" textAnchor="middle" fill="#4ade80" fontSize="8" fontFamily="monospace">
            12 MAYIS · 23:10
          </text>
        </g>
      )}

      {art === 'letter' && (
        <g transform="translate(90,55)">
          <rect x="-54" y="-34" width="108" height="68" rx="3" fill="#26221b" stroke="#a69576" strokeWidth="1.5" />
          <line x1="-40" y1="-18" x2="10" y2="-18" stroke="#f5b342" strokeWidth="2" />
          <line x1="-40" y1="-4" x2="40" y2="-4" stroke="#8f8776" strokeWidth="1.4" />
          <line x1="-40" y1="8" x2="36" y2="8" stroke="#8f8776" strokeWidth="1.4" />
          <circle cx="32" cy="18" r="10" fill="#8f2424" />
          <text x="32" y="-15" textAnchor="middle" fill="#ef4444" fontSize="8" fontFamily="monospace">
            14 MAYIS
          </text>
        </g>
      )}

      {art === 'tower' && (
        <g transform="translate(90,58)">
          <circle cx="0" cy="-26" r="26" fill="none" stroke="#4ade80" strokeWidth="1" opacity="0.28" />
          <circle cx="0" cy="-26" r="16" fill="none" stroke="#4ade80" strokeWidth="1.2" opacity="0.5" />
          <path d="M-20,34 L0,-26 L20,34 M-12,12 L12,12 M-16,24 L16,24" fill="none" stroke="#cbd5cb" strokeWidth="2" />
          <circle cx="0" cy="-26" r="4" fill="#f5b342" />
          <text x="0" y="45" textAnchor="middle" fill="#4ade80" fontSize="8" fontFamily="monospace">
            BAZ KULESİ · 02:14
          </text>
        </g>
      )}

      {art === 'receipt' && (
        <g transform="translate(90,55)">
          <rect x="-46" y="-38" width="92" height="76" rx="3" fill="#202622" stroke="#4ade80" strokeWidth="1.4" />
          <line x1="-34" y1="-22" x2="34" y2="-22" stroke="#64746b" strokeWidth="1.4" />
          <line x1="-34" y1="-8" x2="20" y2="-8" stroke="#64746b" strokeWidth="1.4" />
          <text x="0" y="10" textAnchor="middle" fill="#f5b342" fontSize="11" fontWeight="bold" fontFamily="monospace">
            480.000 TL
          </text>
          <text x="0" y="28" textAnchor="middle" fill="#4ade80" fontSize="9" fontFamily="monospace">
            REF: 7492
          </text>
        </g>
      )}
    </svg>
  );
};
