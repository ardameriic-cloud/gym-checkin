import { useState, useEffect } from 'react';
import { Share, X } from 'lucide-react';

const DISMISS_KEY = 'gym_checkin_install_dismissed_v1';

function isRunningStandalone() {
  if (typeof window === 'undefined') return false;
  const iosStandalone = window.navigator.standalone === true;
  const mediaStandalone =
    window.matchMedia &&
    window.matchMedia('(display-mode: standalone)').matches;
  return iosStandalone || mediaStandalone;
}

export default function InstallBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem(DISMISS_KEY) === '1';
    if (!isRunningStandalone() && !dismissed) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const handleDismiss = () => {
    localStorage.setItem(DISMISS_KEY, '1');
    setVisible(false);
  };

  return (
    <div className="fixed inset-x-0 bottom-safe z-40 px-4 pointer-events-none">
      <div className="max-w-md mx-auto pointer-events-auto bg-[#1C1C1E]/90 backdrop-blur-2xl border border-white/15 rounded-2xl p-3.5 shadow-2xl flex items-center gap-3 animate-fade-slide-up">
        <div className="w-10 h-10 rounded-xl bg-[#0A84FF]/15 border border-[#0A84FF]/30 flex items-center justify-center text-[#0A84FF] shrink-0">
          <Share className="w-5 h-5" />
        </div>
        <p className="text-xs text-zinc-200 leading-relaxed flex-1">
          Uygulama gibi kullanmak için alttaki <strong className="text-white">Paylaş</strong> butonuna basıp <strong className="text-white">‘Ana Ekrana Ekle’</strong>yi seç.
        </p>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Kapat"
          className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white active:scale-90 transition shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
