/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        /* ── MARKA KİMLİĞİ — ANA RENKLER ───────────────────────────────
           Kurumsal kimlik kılavuzu "Temel Tasarım Elemanları / Ana Renkler" */
        'brand-bordo': '#7A1F26',   // ekran sürümü — baskı: #773636 · PANTONE 491 C
        'brand-grey':  '#A7A8AA',   // PANTONE Cool Grey 6C
        'brand-white': '#FFFFFF',   // hero ile aynı sıcak kağıt tonu

        /* Menü sayfasının kağıt zemini — ürün fotoğraflarının çekim
           zeminiyle aynı ton, arkaplansız görseller dikişsiz otursun diye. */
        'brand-kagit': '#FFFFFF',

        /* ── TÜRETİLMİŞ TONLAR ─────────────────────────────────────────
           Kılavuzda yok; siteye zemin ve derinlik lazım olduğu için #773636'nın
           kendi tonundan (hue 0°) türetildi. Nötr gri-siyah yerine bordo
           kökenli olmaları paletin dışına çıkmamalarını sağlıyor. */
        'brand-ink':     '#150C0C',  // en koyu zemin
        'brand-surface': '#1F1212',  // kart / yükseltilmiş yüzey
        'brand-line':    '#2E1B1B',  // ayırıcı çizgi, kenarlık
        'brand-deep':    '#4E1017',  // bordo'nun koyu varyantı (hover, gölge)
        'brand-light':   '#A3313A',  // bordo'nun açık varyantı (vurgu)

        /* ── GERİYE UYUMLULUK ──────────────────────────────────────────
           Eski token adları yeni değerlere işaret ediyor; gözden kaçan bir
           kullanım olursa palet dışına düşmesin diye duruyorlar. */
        'brand-dark':   '#150C0C',
        'brand-orange': '#7A1F26',
        'brand-cream':  '#FFFFFF',
        'brand-brown':  '#A7A8AA',
      },

      fontFamily: {
        /* SİTEDE İKİ FONT VAR — başlık için display, gerisi için body.
           Üçüncü bir font (el yazısı) işletme isteğiyle kaldırıldı; yeni bir
           font eklemeden önce bu iki taneden biriyle çözülüp çözülmediğine bak.

           Gerçek marka fontları stack'in BAŞINDA. Lisanslı .woff2 dosyaları
           public/fonts/ altına konup src/fonts.css'teki @font-face açılınca
           site otomatik olarak gerçek fonta geçer — burada değişiklik gerekmez.
           Şu an devrede olan ücretsiz muadiller ikinci sırada. */
        display: ['Cy Grotesk Grand', 'Archivo Black', 'Impact', 'sans-serif'],
        body:    ['ITC Avant Garde Gothic Pro', 'Poppins', 'system-ui', 'sans-serif'],

        /* Geriye uyumluluk — eski sınıf adları yeni fontlara işaret ediyor.
           `hand` da artık el yazısı değil: gövde fontuna düşüyor ki gözden
           kaçan bir kullanım kalırsa palet dışına çıkmasın. */
        hand:    ['ITC Avant Garde Gothic Pro', 'Poppins', 'system-ui', 'sans-serif'],
        bungee:  ['Cy Grotesk Grand', 'Archivo Black', 'Impact', 'sans-serif'],
        manrope: ['ITC Avant Garde Gothic Pro', 'Poppins', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
