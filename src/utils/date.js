/**
 * Yerel saat dilimine göre YYYY-MM-DD formatında bugünün anahtarını döndürür.
 * Gece 00:00 geçildiğinde yeni gün otomatik başlar.
 */
export function getTodayKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * YYYY-MM-DD anahtarını okunabilir Türkçe tarihe çevirir (örn: "1 Aralık Salı").
 */
export function formatTurkishDate(dateKey) {
  const [year, month, day] = dateKey.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'long',
    weekday: 'long',
  }).format(date);
}
