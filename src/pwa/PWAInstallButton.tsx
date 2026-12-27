import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from './usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center gap-2 rounded-lg bg-[#1d2320]/95 border border-[#f0a63a]/60 px-3.5 min-h-[44px] text-xs font-semibold text-[#f2efe8] hover:border-[#f0a63a] hover:bg-[#262e2a] transition-colors cursor-pointer whitespace-nowrap"
      >
        <Download className="w-3.5 h-3.5 text-[#f0a63a]" />
        Uygulamayı Yükle
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-[#1d2320]/95 border border-[#344038] px-3.5 min-h-[44px] text-xs font-semibold text-[#f2efe8] hover:border-[#f0a63a] cursor-pointer whitespace-nowrap"
        >
          <Download className="w-3.5 h-3.5 text-[#f0a63a]" />
          Ana Ekrana Ekle
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
            <div className="w-full max-w-xs rounded-xl bg-[#1a201d] border border-[#2f3933] p-5 text-[#f2efe8]">
              <h3 className="font-display text-xl font-bold">iPhone / iPad Kurulumu</h3>
              <p className="mt-2 text-xs text-[#c8c3b7] leading-relaxed">
                1. Safari araç çubuğundaki <strong>Paylaş</strong> simgesine dokun.
                <br />
                2. Listeden <strong>Ana Ekrana Ekle</strong> seçeneğini seç.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-4 w-full min-h-[44px] rounded-lg bg-[#f0a63a] text-xs font-semibold text-[#141714] cursor-pointer"
              >
                Kapat
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 rounded-md bg-[#f0a63a] px-3 py-1 text-[11px] font-semibold text-[#141714] shadow-md whitespace-nowrap">
      Çevrimdışı Mod — Önbellek kullanılıyor
    </div>
  );
};
