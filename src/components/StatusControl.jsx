import { useState, useEffect } from 'react';
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  Clock,
  Flame,
  MessageSquare,
  Check,
} from 'lucide-react';
import { STATUS, QUICK_TIMES, WORKOUT_ZONES } from '../constants/gym';

export default function StatusControl({ currentCheckin, onSave }) {
  const status = currentCheckin?.status || null;
  const selectedTime = currentCheckin?.time || '';
  const selectedMuscles = currentCheckin?.muscles || [];

  const [noteInput, setNoteInput] = useState(currentCheckin?.note || '');
  const [noteSavedFeedback, setNoteSavedFeedback] = useState(false);

  useEffect(() => {
    setNoteInput(currentCheckin?.note || '');
  }, [currentCheckin?.note, currentCheckin?.status]);

  const handleStatusSelect = (nextStatus) => {
    onSave({
      status: nextStatus,
      time: nextStatus === STATUS.GOING ? selectedTime || '19:00' : '',
      muscles: nextStatus === STATUS.GOING ? selectedMuscles : [],
      note: nextStatus === STATUS.GOING ? '' : noteInput.slice(0, 40),
    });
  };

  const handleTimeSelect = (timeValue) => {
    onSave({
      status: STATUS.GOING,
      time: selectedTime === timeValue ? '' : timeValue,
      muscles: selectedMuscles,
      note: '',
    });
  };

  const handleCustomTimeChange = (e) => {
    const val = e.target.value;
    onSave({
      status: STATUS.GOING,
      time: val,
      muscles: selectedMuscles,
      note: '',
    });
  };

  const handleMuscleToggle = (zone) => {
    const exists = selectedMuscles.includes(zone);
    const nextMuscles = exists
      ? selectedMuscles.filter((m) => m !== zone)
      : [...selectedMuscles, zone];
    onSave({
      status: STATUS.GOING,
      time: selectedTime || '19:00',
      muscles: nextMuscles,
      note: '',
    });
  };

  const handleNoteSave = (e) => {
    if (e) e.preventDefault();
    if (!status || status === STATUS.GOING) return;
    onSave({
      status,
      time: '',
      muscles: [],
      note: noteInput.trim().slice(0, 40),
    });
    setNoteSavedFeedback(true);
    setTimeout(() => setNoteSavedFeedback(false), 1200);
  };

  const isCustomTime = selectedTime && !QUICK_TIMES.includes(selectedTime);

  return (
    <section className="bg-[#1C1C1E]/90 backdrop-blur-xl border border-white/10 rounded-3xl p-4 shadow-xl">
      <div className="flex items-center justify-between mb-3 px-1">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Bugünkü Durumun
        </h2>
        {status && (
          <span className="text-[11px] font-medium text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#30D158] animate-pulse" />
            Güncellendi
          </span>
        )}
      </div>

      {/* 3 Büyük Başparmak Dostu Durum Butonu */}
      <div className="grid grid-cols-3 gap-2.5">
        <button
          type="button"
          onClick={() => handleStatusSelect(STATUS.GOING)}
          className={`flex flex-col items-center justify-center gap-1.5 py-4 px-2 rounded-2xl border transition-all duration-200 active:scale-[0.96] select-none ${
            status === STATUS.GOING
              ? 'bg-[#30D158]/20 border-[#30D158] text-[#30D158] shadow-lg shadow-[#30D158]/15'
              : 'bg-[#2C2C2E]/80 border-white/5 text-zinc-300 hover:bg-[#2C2C2E]'
          }`}
        >
          <CheckCircle2
            className={`w-7 h-7 ${
              status === STATUS.GOING ? 'text-[#30D158]' : 'text-zinc-400'
            }`}
          />
          <span className="text-sm font-semibold tracking-tight">Geliyorum</span>
        </button>

        <button
          type="button"
          onClick={() => handleStatusSelect(STATUS.NOT_GOING)}
          className={`flex flex-col items-center justify-center gap-1.5 py-4 px-2 rounded-2xl border transition-all duration-200 active:scale-[0.96] select-none ${
            status === STATUS.NOT_GOING
              ? 'bg-[#FF453A]/20 border-[#FF453A] text-[#FF453A] shadow-lg shadow-[#FF453A]/15'
              : 'bg-[#2C2C2E]/80 border-white/5 text-zinc-300 hover:bg-[#2C2C2E]'
          }`}
        >
          <XCircle
            className={`w-7 h-7 ${
              status === STATUS.NOT_GOING ? 'text-[#FF453A]' : 'text-zinc-400'
            }`}
          />
          <span className="text-sm font-semibold tracking-tight">Gelmiyorum</span>
        </button>

        <button
          type="button"
          onClick={() => handleStatusSelect(STATUS.MAYBE)}
          className={`flex flex-col items-center justify-center gap-1.5 py-4 px-2 rounded-2xl border transition-all duration-200 active:scale-[0.96] select-none ${
            status === STATUS.MAYBE
              ? 'bg-[#FF9F0A]/20 border-[#FF9F0A] text-[#FF9F0A] shadow-lg shadow-[#FF9F0A]/15'
              : 'bg-[#2C2C2E]/80 border-white/5 text-zinc-300 hover:bg-[#2C2C2E]'
          }`}
        >
          <HelpCircle
            className={`w-7 h-7 ${
              status === STATUS.MAYBE ? 'text-[#FF9F0A]' : 'text-zinc-400'
            }`}
          />
          <span className="text-sm font-semibold tracking-tight">Belki</span>
        </button>
      </div>

      {/* "Geliyorum" Detay Alanı: Saat & Antrenman Bölgesi */}
      {status === STATUS.GOING && (
        <div className="mt-4 pt-4 border-t border-white/10 space-y-4 animate-fade-slide-up">
          {/* Saat Seçimi */}
          <div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-400 mb-2">
              <Clock className="w-3.5 h-3.5 text-[#30D158]" />
              <span>Saat Kaçta?</span>
            </div>
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
              {QUICK_TIMES.map((time) => {
                const active = selectedTime === time;
                return (
                  <button
                    key={time}
                    type="button"
                    onClick={() => handleTimeSelect(time)}
                    className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-semibold transition active:scale-95 ${
                      active
                        ? 'bg-[#30D158] text-black shadow-sm'
                        : 'bg-[#2C2C2E] text-zinc-200 border border-white/5'
                    }`}
                  >
                    {time}
                  </button>
                );
              })}

              {/* Özel Saat Seçici */}
              <label
                className={`shrink-0 relative flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer transition active:scale-95 ${
                  isCustomTime
                    ? 'bg-[#30D158] text-black shadow-sm'
                    : 'bg-[#2C2C2E] text-zinc-300 border border-white/5'
                }`}
              >
                <span>{isCustomTime ? selectedTime : 'Özel'}</span>
                <input
                  type="time"
                  value={selectedTime}
                  onChange={handleCustomTimeChange}
                  aria-label="Özel saat seç"
                  className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                />
              </label>
            </div>
          </div>

          {/* Antrenman Bölgesi Etiketleri */}
          <div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-400 mb-2">
              <Flame className="w-3.5 h-3.5 text-[#30D158]" />
              <span>Antrenman Bölgesi</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {WORKOUT_ZONES.map((zone) => {
                const active = selectedMuscles.includes(zone);
                return (
                  <button
                    key={zone}
                    type="button"
                    onClick={() => handleMuscleToggle(zone)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium transition active:scale-95 ${
                      active
                        ? 'bg-[#30D158]/20 text-[#30D158] border border-[#30D158]/60'
                        : 'bg-[#2C2C2E] text-zinc-300 border border-white/5'
                    }`}
                  >
                    {zone}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* "Gelmiyorum" veya "Belki" Not/Bahane Alanı */}
      {(status === STATUS.NOT_GOING || status === STATUS.MAYBE) && (
        <form
          onSubmit={handleNoteSave}
          className="mt-4 pt-4 border-t border-white/10 animate-fade-slide-up"
        >
          <div className="flex items-center justify-between text-xs font-medium text-zinc-400 mb-2">
            <span className="flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-zinc-400" />
              Kısa Not / Bahane (İsteğe bağlı)
            </span>
            <span className="tabular-nums text-[11px] text-zinc-500">
              {noteInput.length}/40
            </span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={noteInput}
              maxLength={40}
              onChange={(e) => setNoteInput(e.target.value)}
              onBlur={handleNoteSave}
              placeholder={
                status === STATUS.MAYBE
                  ? 'Örn: İşten erken çıkarsam...'
                  : 'Örn: Dinlenme günü 😴'
              }
              className="flex-1 bg-[#2C2C2E] text-white placeholder-zinc-500 rounded-xl px-3.5 py-2.5 text-sm border border-white/10 focus:outline-none focus:border-white/30 transition"
            />
            <button
              type="submit"
              className={`shrink-0 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition active:scale-95 flex items-center gap-1 ${
                noteSavedFeedback
                  ? 'bg-[#30D158] text-black'
                  : 'bg-white/10 text-white hover:bg-white/15'
              }`}
            >
              {noteSavedFeedback ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Kaydedildi
                </>
              ) : (
                'Kaydet'
              )}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
