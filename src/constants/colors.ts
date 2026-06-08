/**
 * Koyu tema renk paleti.
 * Tüm bileşenler bu merkezi renk tanımlarını kullanır.
 */
export const AppColors = {
  // Ana marka renkleri
  primary: '#60A5FA',        // blue-400 — koyu arka plan için daha açık ton
  primaryDark: '#3B82F6',    // blue-500

  // Arka plan katmanları (koyu tema)
  background: '#0F172A',     // slate-900 — en derin arka plan
  surface: '#1E293B',        // slate-800 — kart ve yüzeyler
  surfaceHigh: '#334155',    // slate-700 — yükseltilmiş öğeler

  // Metin renkleri
  text: '#F1F5F9',           // slate-100 — ana metin
  textSecondary: '#94A3B8',  // slate-400 — ikincil metin

  // Kenarlık ve gölge
  border: '#334155',         // slate-700
  shadow: '#000000',

  // Anlamsal renkler (koyu bg için parlak tonlar)
  success: '#34D399',        // emerald-400
  danger: '#F87171',         // red-400
  warning: '#FBBF24',        // amber-400

  // Tab bar
  tabInactive: '#64748B',    // slate-500

  // Degrade benzeri yüzeyler
  cardGradientStart: '#1E293B',
  cardGradientEnd: '#0F172A',

  // Kategori renkleri (koyu arka plan için parlak)
  categoryTarihi: '#FCD34D',      // amber-300
  categoryTarihiBg: '#1C1301',    // koyu amber
  categoryMuze: '#C4B5FD',        // violet-300
  categoryMuzeBg: '#160B2E',      // koyu violet
  categoryRestoran: '#FCA5A5',    // red-300
  categoryRestoranBg: '#1C0505',  // koyu red
  categoryDoga: '#6EE7B7',        // emerald-300
  categoryDogaBg: '#022C16',      // koyu green

  // Durum kartı arka planları
  successBg: '#022C16',
  warningBg: '#1C1200',
  errorBg: '#1C0505',
} as const;
