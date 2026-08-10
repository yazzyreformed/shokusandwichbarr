import { useEffect, useState } from 'react'

/*
  useMedya — bir CSS medya sorgusunun o an eşleşip eşleşmediğini döndürür.

  Neden CSS yerine JS ile ayırıyoruz: `display: none` verilmiş bir <img>
  tarayıcı tarafından YİNE DE indirilir. Hero'da hem masaüstü hem mobil
  görseli DOM'da duruyordu; telefonlar 320 KB'lık masaüstü görselini de,
  masaüstü de 320 KB'lık dikey mobil görselini de boşuna indiriyordu.
  Sadece eşleşen dalı render edince indirme de tek görsele iniyor.

  Proje SSR kullanmıyor (saf Vite + React SPA), bu yüzden ilk render'da
  window.matchMedia güvenle okunabiliyor — yanlış dalın bir kare boyunca
  görünmesi (hydration flash) söz konusu değil.
*/
export default function useMedya(sorgu) {
  const [eslesti, setEslesti] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(sorgu).matches
  )

  useEffect(() => {
    const mq = window.matchMedia(sorgu)
    const degisti = (e) => setEslesti(e.matches)
    setEslesti(mq.matches)
    mq.addEventListener('change', degisti)
    return () => mq.removeEventListener('change', degisti)
  }, [sorgu])

  return eslesti
}
