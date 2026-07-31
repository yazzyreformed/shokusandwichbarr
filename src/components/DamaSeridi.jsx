/*
  DAMA ŞERİDİ — markanın fiziksel malzemesi.

  Kurumsal kimlik kılavuzu s.30 (Fotoğraf Stili): tepsilerin içine serilen
  kırmızı-beyaz dama kağıdı, marka fotoğraflarının neredeyse hepsinde var.
  Yani bu desen dekoratif bir seçim değil, markanın gerçek bir malzemesi —
  o yüzden sitede bölüm eşiği olarak kullanılıyor.

  2 sıra × yarım kare bordo/boşluk. `zemin` prop'u şeridin altındaki rengi
  belirler: koyu sayfalarda ink, menü sayfasında kağıt.

  Props:
    zemin     — CSS renk değeri (varsayılan: koyu zemin)
    yukseklik — px, tek sıra kare boyu ×2 (varsayılan 44)
*/

export default function DamaSeridi({
  zemin = 'var(--brand-ink)',
  yukseklik = 44,
  className = '',
  style = {},
}) {
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        height: `${yukseklik}px`,
        backgroundColor: zemin,
        backgroundImage:
          'repeating-conic-gradient(var(--brand-bordo) 0% 25%, transparent 0% 50%)',
        backgroundSize: `${yukseklik}px ${yukseklik}px`,
        backgroundPosition: '0 0',
        ...style,
      }}
    />
  )
}
