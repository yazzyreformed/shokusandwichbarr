/*
  MARKA İKON SETİ — kurumsal kimlik kılavuzu s.24-25.

  Kılavuzun kendi ifadesiyle: "Tüm ikonlar, markanın minimal karakterini
  yansıtan ortak çizgi dili ve oran sistemiyle oluşturulmuştur."

  Ortak kurallar (kılavuzdaki setten okundu):
    · yalnız kontur, dolgu yok
    · tek ve sabit çizgi kalınlığı — burada 1.5 (24'lük kutuda)
    · yuvarlatılmış uç ve birleşim
    · renk currentColor; kullanıldığı yerin rengini alır

  Kılavuzda ayrıca WC ikonları var; onlar fiziksel yönlendirme içindir
  (tabela, tuvalet kapısı) — sitede karşılığı olmadığı için buraya alınmadı.
*/

const ortak = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  xmlns: 'http://www.w3.org/2000/svg',
}

/* Çatal · Kaşık · Bıçak — yancılar, servis */
export function IkonCatalKasik({ size = 24, ...p }) {
  return (
    <svg {...ortak} width={size} height={size} {...p}>
      {/* kaşık */}
      <ellipse cx="4.6" cy="6" rx="2.4" ry="3.4" />
      <path d="M4.6 9.4V21" />
      {/* çatal */}
      <path d="M10.4 2.6v4.6a1.6 1.6 0 0 0 3.2 0V2.6" />
      <path d="M12 2.6v4.6" />
      <path d="M12 8.8V21" />
      {/* bıçak */}
      <path d="M19.6 2.6c1.7 2.3 1.7 6.4 0 8.7-1.7-2.3-1.7-6.4 0-8.7Z" />
      <path d="M19.6 11.3V21" />
    </svg>
  )
}

/* Aşçı şapkası — mutfak, şef */
export function IkonSefSapkasi({ size = 24, ...p }) {
  return (
    <svg {...ortak} width={size} height={size} {...p}>
      <path d="M6.8 13.4C4.4 13.4 2.8 11.7 2.8 9.6c0-1.9 1.4-3.5 3.2-3.7C6.5 3.7 8.4 2.1 10.7 2.1h2.6c2.3 0 4.2 1.6 4.7 3.8 1.8.2 3.2 1.8 3.2 3.7 0 2.1-1.6 3.8-4 3.8" />
      <path d="M6.8 13.4v6.9h10.4v-6.9" />
      <path d="M6.8 16.6h10.4" />
    </svg>
  )
}

/* Kapaklı tabak (cloche) — sunum, ana ürün */
export function IkonKapakliTabak({ size = 24, ...p }) {
  return (
    <svg {...ortak} width={size} height={size} {...p}>
      <circle cx="12" cy="3.6" r="1.2" />
      <path d="M3.4 16.2a8.6 8.6 0 0 1 17.2 0" />
      <path d="M2 16.2h20" />
      <path d="M5.6 19.6h12.8" />
    </svg>
  )
}

/* Fincan — sıcak içecek */
export function IkonFincan({ size = 24, ...p }) {
  return (
    <svg {...ortak} width={size} height={size} {...p}>
      <path d="M3.6 9h12.2v4.6a6.1 5.4 0 0 1-12.2 0Z" />
      <path d="M15.8 10.3h1.6a2.5 2.5 0 0 1 0 5h-1.6" />
      <path d="M2.4 20.4h17.2" />
      <path d="M7.4 6.1c0-1.3 1.3-1.3 1.3-2.6" />
      <path d="M11.2 6.1c0-1.3 1.3-1.3 1.3-2.6" />
    </svg>
  )
}

/* Kokteyl — soğuk / bar içecekleri */
export function IkonKokteyl({ size = 24, ...p }) {
  return (
    <svg {...ortak} width={size} height={size} {...p}>
      <path d="M3.4 5.6h17.2L12 14.2Z" />
      <path d="M12 14.2v5.6" />
      <path d="M8.2 19.8h7.6" />
      <circle cx="17.6" cy="3" r="1.5" />
      <path d="M16.6 4.2 14.8 6" />
    </svg>
  )
}

/* Ad → component eşlemesi; veri içinde ikon adı string olarak taşınabilsin diye */
export const IKONLAR = {
  catalKasik:    IkonCatalKasik,
  sefSapkasi:    IkonSefSapkasi,
  kapakliTabak:  IkonKapakliTabak,
  fincan:        IkonFincan,
  kokteyl:       IkonKokteyl,
}
