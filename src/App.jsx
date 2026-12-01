import { useState, useEffect, useCallback } from 'react';
import { Pencil, Sparkles, WifiOff } from 'lucide-react';
import { isFirebaseConfigured } from './services/firebase';
import {
  getStoredProfile,
  saveStoredProfile,
  subscribeTodayCheckins,
  saveUserCheckin,
} from './services/checkinService';
import { formatTurkishDate, getTodayKey } from './utils/date';
import OnboardingModal from './components/OnboardingModal';
import StatusControl from './components/StatusControl';
import SquadList from './components/SquadList';
import InstallBanner from './components/InstallBanner';

export default function App() {
  const [todayKey, setTodayKey] = useState(() => getTodayKey());
  const [profile, setProfile] = useState(() => getStoredProfile());
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [checkins, setCheckins] = useState([]);
  const [syncError, setSyncError] = useState(null);

  // İlk açılışta isim yoksa onboarding modalını aç
  useEffect(() => {
    if (!profile) {
      setIsProfileModalOpen(true);
    }
  }, [profile]);

  // Gece 00:00 geçtiğinde otomatik gün sıfırlama kontrolü
  useEffect(() => {
    const checkDateChange = () => {
      const latestKey = getTodayKey();
      setTodayKey((prev) => (prev !== latestKey ? latestKey : prev));
    };

    const interval = setInterval(checkDateChange, 30_000);
    document.addEventListener('visibilitychange', checkDateChange);

    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', checkDateChange);
    };
  }, []);

  // Bugünün check-in listesini gerçek zamanlı dinle
  useEffect(() => {
    setSyncError(null);
    const unsubscribe = subscribeTodayCheckins(
      todayKey,
      (items) => {
        setCheckins(items);
        setSyncError(null);
      },
      () => {
        setSyncError('Bağlantı hatası: Firestore erişimini kontrol et.');
      }
    );
    return () => unsubscribe();
  }, [todayKey]);

  const currentUserCheckin = profile
    ? checkins.find((c) => c.userId === profile.userId) || null
    : null;

  const handleSaveProfile = async ({ name, emoji }) => {
    const saved = saveStoredProfile({
      userId: profile?.userId,
      name,
      emoji,
    });
    setProfile(saved);
    setIsProfileModalOpen(false);

    // Kullanıcının bugün zaten bir kaydı varsa isim/emoji güncellemesini hemen yansıt
    if (currentUserCheckin) {
      try {
        await saveUserCheckin(todayKey, saved, currentUserCheckin);
      } catch (err) {
        console.error('Profil güncelleme yansıtılamadı:', err);
      }
    }
  };

  const handleSaveCheckin = useCallback(
    async (checkinData) => {
      if (!profile) {
        setIsProfileModalOpen(true);
        return;
      }
      try {
        await saveUserCheckin(todayKey, profile, checkinData);
      } catch (err) {
        console.error('Check-in kaydedilemedi:', err);
        setSyncError('Durum kaydedilemedi. İnternetini kontrol et.');
      }
    },
    [todayKey, profile]
  );

  return (
    <div className="min-h-dvh bg-black text-white flex flex-col">
      {/* Demo Modu Üst Uyarısı */}
      {!isFirebaseConfigured && (
        <div className="bg-amber-500/15 border-b border-amber-500/25 px-4 py-1.5 pt-safe text-center">
          <p className="text-[11px] font-medium text-amber-300 inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              Demo Modu: Veriler bu cihazda saklanır (.env ile Firebase bağlanabilir)
            </span>
          </p>
        </div>
      )}

      {/* iOS Sticky Glassmorphic Header */}
      <header
        className={`sticky top-0 z-30 bg-black/80 backdrop-blur-xl border-b border-white/10 px-4 pb-3 ${
          isFirebaseConfigured ? 'pt-safe' : 'pt-3'
        }`}
      >
        <div className="max-w-md mx-auto flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              {formatTurkishDate(todayKey)}
            </p>
            <h1 className="text-xl font-bold tracking-tight text-white truncate">
              Spora Geliyor Muyuz?
            </h1>
          </div>

          {profile && (
            <button
              type="button"
              onClick={() => setIsProfileModalOpen(true)}
              className="shrink-0 flex items-center gap-2 bg-[#1C1C1E] hover:bg-[#2C2C2E] border border-white/10 rounded-full pl-2.5 pr-3 py-1.5 active:scale-95 transition"
              title="Adını değiştir"
            >
              <span className="text-base leading-none">{profile.emoji}</span>
              <span className="text-xs font-semibold text-white max-w-[90px] truncate">
                {profile.name}
              </span>
              <Pencil className="w-3 h-3 text-zinc-400" />
            </button>
          )}
        </div>
      </header>

      {/* Ana İçerik */}
      <main className="flex-1 w-full max-w-md mx-auto px-4 pt-4 pb-28 space-y-5">
        {syncError && (
          <div className="bg-[#FF453A]/15 border border-[#FF453A]/30 rounded-2xl px-4 py-3 flex items-center gap-2.5 text-xs text-[#FF453A]">
            <WifiOff className="w-4 h-4 shrink-0" />
            <span>{syncError}</span>
          </div>
        )}

        {/* Üst Kısım: Günlük Durum Seçimi */}
        <StatusControl
          currentCheckin={currentUserCheckin}
          onSave={handleSaveCheckin}
        />

        {/* Alt Kısım: Canlı Ekip Listesi */}
        <SquadList
          checkins={checkins}
          currentUserId={profile?.userId}
        />
      </main>

      {/* iOS Safari Ana Ekrana Ekle Yönlendirmesi */}
      <InstallBanner />

      {/* İsim & Emoji Girişi / Düzenleme Modalı */}
      <OnboardingModal
        isOpen={isProfileModalOpen}
        initialProfile={profile}
        canDismiss={Boolean(profile)}
        onSave={handleSaveProfile}
        onClose={() => setIsProfileModalOpen(false)}
      />
    </div>
  );
}
