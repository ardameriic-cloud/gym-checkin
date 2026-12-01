import { Clock, Users } from 'lucide-react';
import { STATUS } from '../constants/gym';

function sortGoingByTime(a, b) {
  if (a.time && b.time) {
    return a.time.localeCompare(b.time);
  }
  if (a.time) return -1;
  if (b.time) return 1;
  return (a.name || '').localeCompare(b.name || '', 'tr');
}

function SquadCard({ item, isCurrentUser }) {
  const isGoing = item.status === STATUS.GOING;
  const isMaybe = item.status === STATUS.MAYBE;

  const badgeStyle = isGoing
    ? 'bg-[#30D158]/15 text-[#30D158] border-[#30D158]/30'
    : isMaybe
    ? 'bg-[#FF9F0A]/15 text-[#FF9F0A] border-[#FF9F0A]/30'
    : 'bg-[#FF453A]/15 text-[#FF453A] border-[#FF453A]/30';

  const avatarBg = isGoing
    ? 'bg-[#30D158]/15 border-[#30D158]/30'
    : isMaybe
    ? 'bg-[#FF9F0A]/15 border-[#FF9F0A]/30'
    : 'bg-[#FF453A]/10 border-[#FF453A]/20';

  return (
    <div
      className={`flex items-start justify-between gap-3 p-3.5 rounded-2xl border transition ${
        isCurrentUser
          ? 'bg-[#1C1C1E] border-white/20 shadow-md'
          : 'bg-[#1C1C1E]/80 border-white/5'
      }`}
    >
      <div className="flex items-start gap-3 min-w-0">
        <div
          className={`w-11 h-11 rounded-2xl border flex items-center justify-center text-xl shrink-0 ${avatarBg}`}
        >
          {item.emoji || '💪'}
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[15px] text-white truncate">
              {item.name}
            </span>
            {isCurrentUser && (
              <span className="text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full bg-white/15 text-zinc-200">
                Sen
              </span>
            )}
          </div>

          {isGoing && item.muscles?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-1.5">
              {item.muscles.map((muscle) => (
                <span
                  key={muscle}
                  className="text-[11px] font-medium px-2 py-0.5 rounded-lg bg-[#2C2C2E] text-zinc-300 border border-white/5"
                >
                  {muscle}
                </span>
              ))}
            </div>
          )}

          {isGoing && (!item.muscles || item.muscles.length === 0) && (
            <p className="text-xs text-zinc-500 mt-0.5">Antrenman</p>
          )}

          {!isGoing && item.note && (
            <p className="text-xs text-zinc-400 mt-1 break-words">
              “{item.note}”
            </p>
          )}

          {!isGoing && !item.note && (
            <p className="text-xs text-zinc-500 mt-0.5">
              {isMaybe ? 'Henüz kesin değil' : 'Bugün pas'}
            </p>
          )}
        </div>
      </div>

      {/* Sağ Rozet (Saat veya Durum) */}
      <div className="shrink-0">
        {isGoing ? (
          <div
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-semibold border tabular-nums ${badgeStyle}`}
          >
            <Clock className="w-3 h-3" />
            <span>{item.time || 'Belirsiz'}</span>
          </div>
        ) : (
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-xl text-[11px] font-semibold border ${badgeStyle}`}
          >
            {isMaybe ? 'Belki' : 'Gelmiyor'}
          </span>
        )}
      </div>
    </div>
  );
}

export default function SquadList({ checkins, currentUserId }) {
  const goingList = checkins
    .filter((c) => c.status === STATUS.GOING)
    .sort(sortGoingByTime);

  const maybeList = checkins
    .filter((c) => c.status === STATUS.MAYBE)
    .sort((a, b) => (a.name || '').localeCompare(b.name || '', 'tr'));

  const notGoingList = checkins
    .filter((c) => c.status === STATUS.NOT_GOING)
    .sort((a, b) => (a.name || '').localeCompare(b.name || '', 'tr'));

  const totalCount = goingList.length + maybeList.length + notGoingList.length;

  return (
    <section className="space-y-4">
      {/* Özet Sayaç */}
      <div className="bg-[#1C1C1E]/90 backdrop-blur-xl border border-white/10 rounded-2xl px-4 py-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-medium text-zinc-200 flex-wrap">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#30D158]" />
            <strong className="text-white tabular-nums">{goingList.length}</strong> Kişi Geliyor
          </span>
          <span className="text-zinc-600">•</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#FF9F0A]" />
            <strong className="text-white tabular-nums">{maybeList.length}</strong> Belki
          </span>
          <span className="text-zinc-600">•</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#FF453A]" />
            <strong className="text-white tabular-nums">{notGoingList.length}</strong> Gelmiyor
          </span>
        </div>
      </div>

      {/* Boş Durum */}
      {totalCount === 0 && (
        <div className="bg-[#1C1C1E]/60 border border-white/5 rounded-3xl p-8 text-center">
          <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-3 text-zinc-400">
            <Users className="w-6 h-6" />
          </div>
          <p className="text-sm font-medium text-zinc-300">
            Bugün henüz kimse durum bildirmedi
          </p>
          <p className="text-xs text-zinc-500 mt-1">
            İlk check-in’i yukarıdan sen yap!
          </p>
        </div>
      )}

      {/* Geliyorum Grubu */}
      {goingList.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#30D158] px-1">
            Gelenler ({goingList.length})
          </h3>
          <div className="space-y-2">
            {goingList.map((item) => (
              <SquadCard
                key={item.userId}
                item={item}
                isCurrentUser={item.userId === currentUserId}
              />
            ))}
          </div>
        </div>
      )}

      {/* Belki Grubu */}
      {maybeList.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#FF9F0A] px-1">
            Belki ({maybeList.length})
          </h3>
          <div className="space-y-2">
            {maybeList.map((item) => (
              <SquadCard
                key={item.userId}
                item={item}
                isCurrentUser={item.userId === currentUserId}
              />
            ))}
          </div>
        </div>
      )}

      {/* Gelmiyorum Grubu */}
      {notGoingList.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#FF453A] px-1">
            Gelmeyenler ({notGoingList.length})
          </h3>
          <div className="space-y-2">
            {notGoingList.map((item) => (
              <SquadCard
                key={item.userId}
                item={item}
                isCurrentUser={item.userId === currentUserId}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
