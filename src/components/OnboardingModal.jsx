import { useState, useEffect } from 'react';
import { Dumbbell, X } from 'lucide-react';
import { AVATAR_EMOJIS } from '../constants/gym';

export default function OnboardingModal({
  isOpen,
  initialProfile,
  canDismiss,
  onSave,
  onClose,
}) {
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('💪');

  useEffect(() => {
    if (isOpen) {
      setName(initialProfile?.name || '');
      setEmoji(initialProfile?.emoji || '💪');
    }
  }, [isOpen, initialProfile]);

  if (!isOpen) return null;

  const trimmed = name.trim();
  const isValid = trimmed.length >= 2;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;
    onSave({ name: trimmed, emoji });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-md p-0 sm:p-4 animate-fade-slide-up">
      <div className="w-full sm:max-w-md bg-[#1C1C1E] border border-white/10 rounded-t-3xl sm:rounded-3xl p-6 pb-safe shadow-2xl">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#30D158]/15 border border-[#30D158]/30 flex items-center justify-center text-[#30D158]">
              <Dumbbell className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-white">
                {canDismiss ? 'Profilini Düzenle' : 'Hoş Geldin!'}
              </h2>
              <p className="text-xs text-zinc-400">
                {canDismiss
                  ? 'Adını veya spor emojini güncelleyebilirsin.'
                  : 'Ekip seni tanısın, tek seferlik adını gir.'}
              </p>
            </div>
          </div>

          {canDismiss && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Kapat"
              className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-zinc-300 active:scale-90 transition"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="profile-name"
              className="block text-xs font-medium text-zinc-400 mb-2"
            >
              Adın veya Lakabın
            </label>
            <input
              id="profile-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={20}
              autoFocus
              placeholder="Örn: Arda"
              className="w-full bg-[#2C2C2E] text-white placeholder-zinc-500 rounded-2xl px-4 py-3.5 text-base border border-white/10 focus:outline-none focus:border-[#30D158] transition"
            />
          </div>

          <div>
            <span className="block text-xs font-medium text-zinc-400 mb-2.5">
              Spor Emojin
            </span>
            <div className="grid grid-cols-5 gap-2.5">
              {AVATAR_EMOJIS.map((item) => {
                const selected = emoji === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setEmoji(item)}
                    className={`h-12 rounded-2xl text-2xl flex items-center justify-center transition active:scale-90 ${
                      selected
                        ? 'bg-[#30D158]/20 border-2 border-[#30D158] shadow-sm'
                        : 'bg-[#2C2C2E] border border-white/5 hover:bg-white/10'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            disabled={!isValid}
            className="w-full py-3.5 rounded-2xl font-semibold text-base transition active:scale-[0.98] disabled:opacity-40 disabled:active:scale-100 bg-[#30D158] text-black shadow-lg shadow-[#30D158]/20"
          >
            {canDismiss ? 'Değişiklikleri Kaydet' : 'Başlayalım'}
          </button>
        </form>
      </div>
    </div>
  );
}
