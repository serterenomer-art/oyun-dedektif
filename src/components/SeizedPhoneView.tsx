import React, { useState } from 'react';
import {
  CreditCard,
  Image as ImageIcon,
  MessageSquare,
  Phone,
  Trash2,
  Check,
} from 'lucide-react';
import type { PhoneCall, PhoneMessage } from '../archive/types';
import { archiveSfx } from '../archive/sfx';
import { SymbolIllustration } from './SymbolIllustration';

interface SeizedPhoneViewProps {
  messages: PhoneMessage[];
  calls: PhoneCall[];
  bankNote: {
    iban: string;
    amount: string;
    date: string;
    refCode: string;
    recipient: string;
  };
  recoveredDeleted: boolean;
  onRecoverDeleted: () => void;
}

type PhoneApp = 'messages' | 'trash' | 'calls' | 'bank' | 'gallery';

export const SeizedPhoneView: React.FC<SeizedPhoneViewProps> = ({
  messages,
  calls,
  bankNote,
  recoveredDeleted,
  onRecoverDeleted,
}) => {
  const [app, setApp] = useState<PhoneApp>('messages');
  const normalMsgs = messages.filter((m) => !m.deleted);
  const deletedMsgs = messages.filter((m) => m.deleted);

  const openApp = (next: PhoneApp) => {
    archiveSfx.unlock();
    archiveSfx.playTypeClick();
    setApp(next);
  };

  return (
    <div className="rounded-xl bg-[#0e1210] border-2 border-[#344038] overflow-hidden max-w-sm mx-auto">
      {/* Phone Status Bar */}
      <div className="px-3.5 py-2 bg-[#161c18] border-b border-[#263029] flex items-center justify-between text-[11px] font-mono text-[#a8b6ac]">
        <span>02:41</span>
        <span className="text-[#4ade80]">ELE GEÇİRİLEN CİHAZ</span>
        <span>%34</span>
      </div>

      {/* App Screen */}
      <div className="p-3.5 min-h-[220px] space-y-2.5 bg-[#0c100e]">
        {app === 'messages' && (
          <div className="space-y-2">
            <div className="text-xs font-semibold text-[#f5b342]">Mesajlar</div>
            {normalMsgs.map((m) => (
              <div
                key={m.id}
                className="p-2.5 rounded-lg bg-[#18201b] border border-[#2a352e] text-xs space-y-1"
              >
                <div className="flex justify-between font-mono text-[10px] text-[#9eb0a3]">
                  <span className="font-bold text-[#f2f5f2]">{m.sender}</span>
                  <span>{m.time}</span>
                </div>
                <p className="text-[#d6dfd8] leading-snug">{m.text}</p>
              </div>
            ))}
            <div className="text-[11px] text-[#94a69a] pt-1">
              İpucu: Alttaki <strong>Çöp Kutusu</strong> simgesinden silinen mesajları kontrol et.
            </div>
          </div>
        )}

        {app === 'trash' && (
          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-[#ef4444]">Çöp Kutusu (Silinmiş SMS)</div>
            {deletedMsgs.map((m) => (
              <div
                key={m.id}
                className="p-3 rounded-lg bg-[#211515] border border-[#ef4444]/40 text-xs space-y-2"
              >
                <div className="flex justify-between font-mono text-[10px] text-[#f5a3a3]">
                  <span>{m.sender}</span>
                  <span>{m.time} · SİLİNDİ</span>
                </div>
                {recoveredDeleted ? (
                  <>
                    <p className="text-[#f4ecec] leading-snug font-mono">{m.text}</p>
                    <div className="text-[11px] text-[#4ade80] flex items-center gap-1">
                      <Check size={13} /> Delil dosyalarına eklendi
                    </div>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={onRecoverDeleted}
                    className="w-full min-h-[42px] rounded-md bg-[#ef4444] hover:bg-[#f45858] text-white font-semibold text-xs cursor-pointer"
                  >
                    Silinmiş Mesajı Kurtar
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {app === 'calls' && (
          <div className="space-y-2">
            <div className="text-xs font-semibold text-[#4ade80]">Arama Kayıtları</div>
            {calls.map((c) => (
              <div
                key={c.id}
                className="p-2.5 rounded-lg bg-[#18201b] border border-[#2a352e] text-xs"
              >
                <div className="flex justify-between">
                  <span className="font-semibold text-[#f2f5f2]">{c.who}</span>
                  <span className="font-mono text-[#f5b342]">{c.time}</span>
                </div>
                <div className="text-[10px] text-[#9eb0a3] mt-0.5">
                  {c.direction} · {c.duration} {c.note ? `· ${c.note}` : ''}
                </div>
              </div>
            ))}
          </div>
        )}

        {app === 'bank' && (
          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-[#f5b342]">Banka Dekontu</div>
            <div className="p-3 rounded-lg bg-[#18201b] border border-[#f5b342]/45 text-xs font-mono space-y-1.5">
              <div className="text-[#ef4444] text-lg font-bold">{bankNote.amount}</div>
              <div className="text-[#d6dfd8]">Alıcı: {bankNote.recipient}</div>
              <div className="text-[#9eb0a3]">Tarih: {bankNote.date}</div>
              <div className="text-[#9eb0a3]">IBAN: {bankNote.iban}</div>
              <div className="pt-1.5 mt-1 border-t border-[#2a352e] text-[#4ade80] font-bold">
                Transfer Ref / PIN: {bankNote.refCode}
              </div>
            </div>
          </div>
        )}

        {app === 'gallery' && (
          <div className="space-y-2">
            <div className="text-xs font-semibold text-[#4ade80]">Galeri &amp; Konum Kaydı</div>
            <SymbolIllustration art="tower" className="w-full h-32" />
            <p className="text-[11px] text-[#c5d1c8]">
              Son ekran görüntüsü: 02:14 Liman Kulesi baz istasyonu kapsama haritası.
            </p>
          </div>
        )}
      </div>

      {/* Mini Phone Dock */}
      <div className="grid grid-cols-5 border-t border-[#263029] bg-[#141a16]">
        {(
          [
            ['messages', 'SMS', MessageSquare],
            ['trash', 'Çöp', Trash2],
            ['calls', 'Arama', Phone],
            ['bank', 'Banka', CreditCard],
            ['gallery', 'Galeri', ImageIcon],
          ] as Array<[PhoneApp, string, React.FC<{ size?: number }>]>
        ).map(([key, label, Icon]) => {
          const active = app === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => openApp(key)}
              className={`min-h-[50px] flex flex-col items-center justify-center gap-0.5 text-[10px] cursor-pointer ${
                active ? 'text-[#f5b342] bg-[#1e2620]' : 'text-[#8ea094] hover:text-white'
              }`}
            >
              <Icon size={15} />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
