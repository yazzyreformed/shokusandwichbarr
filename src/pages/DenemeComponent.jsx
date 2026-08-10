import SargiIzgarasi from '../components/SargiIzgarasi'

/*
  DENEME SAYFASI — /deneme-component

  Sitenin parçası değil, navigasyonda linki yok. Tek işi yeni component'i
  gerçek scroll koşullarında göstermek: üstünde ve altında birer boşluk bloğu
  var ki sticky pin (scroll kilidi) girişi–çıkışı görülebilsin.

  DİKKAT: SargiIzgarasi sticky kullanıyor — bu sayfada hiçbir üst sarmalayıcıya
  overflow: hidden/auto/scroll verilmemeli. Yatay taşma gerekirse overflow-x: clip.
  Sayfayı saran 25px bordo çerçeve de bilerek yok: çerçeve fixed bir katman ve
  bu sayfada component'in kenarlara nasıl oturduğunu görmeyi zorlaştırıyor.
*/

export default function DenemeComponent() {
  return (
    <main style={{ background: 'var(--brand-ink)', overflowX: 'clip' }}>
      <Blok
        etiket="Deneme sayfası"
        baslik="Sargı Izgarası"
        metin="Aşağı kaydır: desen satır ekseninde akar, afiş satır satır açılır. Yukarı kaydırınca sütun eksenine geçer ve reveal geri sarar."
      />

      <SargiIzgarasi />

      <Blok
        etiket="Bölüm bitti"
        baslik="Buradan sonrası boş"
        metin="Sticky pin çözüldü; sayfa normal akışına döndü. Component'in çıkışı burada gözlenir."
      />
    </main>
  )
}

function Blok({ etiket, baslik, metin }) {
  return (
    <section
      style={{
        minHeight: '90vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '4rem 1.5rem',
        gap: '1rem',
      }}
    >
      <p
        style={{
          margin: 0,
          fontFamily: "'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif",
          fontSize: '.7rem',
          fontWeight: 600,
          letterSpacing: '.45em',
          textTransform: 'uppercase',
          color: 'var(--brand-bordo)',
        }}
      >
        {etiket}
      </p>

      <h1
        style={{
          margin: 0,
          fontFamily: "'Cy Grotesk Grand', 'Archivo Black', Impact, sans-serif",
          fontSize: 'clamp(2rem, 6vw, 4.5rem)',
          lineHeight: '.9',
          textTransform: 'uppercase',
          color: 'var(--brand-white)',
        }}
      >
        {baslik}
      </h1>

      <p
        style={{
          margin: 0,
          maxWidth: '46ch',
          fontFamily: "'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif",
          fontSize: '.9rem',
          lineHeight: 1.7,
          color: 'rgb(var(--brand-kagit-rgb) / .55)',
        }}
      >
        {metin}
      </p>
    </section>
  )
}
