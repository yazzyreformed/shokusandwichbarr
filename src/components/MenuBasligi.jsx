/*
  MENÜ BAŞLIĞI — marka kılavuzundaki "THE SHO-KU PATTERN" wordmark'ının
  ekran karşılığı.

  Kılavuzdaki dizilim iki satır (SHO üstte, KU altta); burada kullanıcı kararıyla
  TEK SATIR yatay. Wordmark'ın karakteri satır sayısında değil, harflerin tek tek
  farklı açılara devrilmesinde ve kalın gövdesinde — o korunuyor.

  O harfi font glyph'i DEĞİL, kendi SVG'si: içindeki boşluk gerçek bir delik
  (fill-rule evenodd) ve shokupan dilimi biçiminde. Kılavuzda da öyle. Delik
  gerçek olduğu için zemin ne olursa içinden o görünüyor — kağıt rengi
  değişirse burada düzeltme gerekmez.

  Erişilebilirlik: harfler dekoratif, başlığın okunur karşılığı sr-only metin.
*/

export default function MenuBasligi() {
  return (
    <>
    <h1 className="mb-baslik">
      <span className="sr-only">SHOKU Menü</span>

      <span className="mb-el" aria-hidden="true">THE</span>

      <span className="mb-kelime" aria-hidden="true">
        <span className="mb-harf mb-s">S</span>
        <span className="mb-harf mb-h">H</span>

        <span className="mb-harf mb-o">
          <svg viewBox="0 0 100 100" className="mb-o-svg">
            {/* dış oval + içindeki ekmek dilimi tek path; evenodd ile dilim delik olur */}
            <path
              fillRule="evenodd"
              d="M50 2 C77 2 98 22 98 50 C98 78 77 98 50 98 C23 98 2 78 2 50 C2 22 23 2 50 2 Z
                 M34 70 L34 47 C34 33 41 27 50 27 C59 27 66 33 66 47 L66 70 C66 72 65 73 63 73 L37 73 C35 73 34 72 34 70 Z"
            />
          </svg>
        </span>

        <span className="mb-harf mb-k">K</span>
        <span className="mb-harf mb-u">U</span>
      </span>

      <span className="mb-menu" aria-hidden="true">MENÜ</span>
    </h1>

    {/* style h1'in DIŞINDA — içeride kalırsa CSS metni başlığın metin
        içeriğine ve erişilebilir adına karışıyor */}
    <style>{`
        .mb-baslik{
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0;
          margin: 0;
          padding: clamp(1.6rem, 4vh, 3rem) 1.9rem clamp(.4rem, 1.5vh, 1rem);
        }

        /* el yazısı "THE" — logoda BÜYÜK harf ve marker kalınlığında yazılıyor.
           Covered By Your Grace ince uçlu bir el yazısı; logodaki marker
           ağırlığına yaklaşsın diye text-stroke ile gövde kalınlaştırıldı.
           (Logodaki "THE" büyük ihtimalle çizilmiş özel harf — asıl dosya
           gelirse burayı SVG ile değiştirmek birebir sonuç verir.) */
        .mb-el{
          font-family: 'Covered By Your Grace', cursive;
          font-size: clamp(2rem, 4.6vw, 3.4rem);
          line-height: 1;
          letter-spacing: .02em;
          color: var(--brand-bordo);
          -webkit-text-stroke: 1.5px var(--brand-bordo);
          paint-order: stroke fill;
          transform: rotate(-4deg);
          margin-bottom: clamp(-.5rem, -1vw, -.25rem);
          align-self: center;
        }

        /* harfler: tek satır, hafif iç içe, her biri kendi açısında */
        .mb-kelime{
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .mb-harf{
          font-family: 'Cy Grotesk Grand', 'Archivo Black', Impact, sans-serif;
          font-size: clamp(3.2rem, 9.5vw, 7.5rem);
          line-height: .82;
          color: var(--brand-bordo);
          display: inline-block;
          /* kılavuzdaki gibi harfler birbirine değecek kadar sıkı */
          margin-inline: -.035em;
        }
        /* açılar kılavuzdaki dizilimden alındı — düzenli değil, olmamalı da */
        .mb-s{ transform: rotate(-9deg)  translateY(.02em); }
        .mb-h{ transform: rotate(4deg)   translateY(-.03em); }
        .mb-o{ transform: rotate(-3deg); }
        .mb-k{ transform: rotate(5deg)   translateY(.03em); }
        .mb-u{ transform: rotate(-7deg)  translateY(-.01em); }

        /* O — glyph değil, delikli kendi biçimi */
        .mb-o{
          display: inline-flex;
          align-items: center;
          margin-inline: -.02em;
        }
        .mb-o-svg{
          width: .86em; height: .86em;
          display: block;
          fill: var(--brand-bordo);
        }

        /* alt satır — basılı menüdeki "MENÜ" */
        .mb-menu{
          font-family: 'Cy Grotesk Grand', 'Archivo Black', Impact, sans-serif;
          font-size: clamp(.95rem, 2.2vw, 1.7rem);
          letter-spacing: .34em;
          text-indent: .34em;          /* sondaki letter-spacing'i optik olarak dengeler */
          line-height: 1;
          color: var(--brand-bordo);
          margin-top: clamp(.3rem, 1vw, .7rem);
        }

        @media (max-width: 767px){
          .mb-harf{ font-size: clamp(2.6rem, 15vw, 4.4rem); }
          .mb-el{ font-size: clamp(1.5rem, 8vw, 2.2rem); -webkit-text-stroke-width: 1px; }
          .mb-menu{ font-size: .8rem; letter-spacing: .28em; text-indent: .28em; }
        }
      `}</style>
    </>
  )
}
