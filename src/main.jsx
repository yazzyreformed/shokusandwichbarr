import { StrictMode, Suspense, lazy, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import './index.css'
import App from './App'
import SayfaMeta from './lib/SayfaMeta'

/*
  Anasayfa (App) doğrudan import ediliyor — açılış sayfası, ertelenmesi
  ilk boyamayı geciktirir. Diğer rotalar React.lazy ile ayrı parçalara
  bölündü: ziyaretçilerin çoğu yalnızca anasayfayı açıyor, menü ve franchise
  sayfalarının kodunu da indirmelerinin bir anlamı yoktu.
*/
const MenuSayfasi        = lazy(() => import('./pages/MenuSayfasi'))
const Iletisim           = lazy(() => import('./pages/Iletisim'))
const Hakkimizda         = lazy(() => import('./pages/Hakkimizda'))
const Franchise          = lazy(() => import('./pages/Franchise'))
const Bulunamadi         = lazy(() => import('./pages/Bulunamadi'))
/* Sunum sayfası — sitenin parçası değil, navigasyonda yok.
   Anasayfadaki OneCikanlar bölümüne alternatif gösterimi. */
const KategoriAlternatif = lazy(() => import('./pages/KategoriAlternatif'))
/* Component deneme sayfası — sitenin parçası değil, navigasyonda yok. */
const DenemeComponent    = lazy(() => import('./pages/DenemeComponent'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

/* Parça inerken görünen ara ekran. Sayfa zemini koyu; beyaz bir boşluk
   yerine aynı koyu zemin gösteriliyor ki geçiş sıçramasın. */
function Yukleniyor() {
  return (
    <div
      style={{ minHeight: '100svh', background: 'var(--brand-ink)' }}
      role="status"
      aria-label="Sayfa yükleniyor"
    />
  )
}

function Root() {
  return (
    <>
      <ScrollToTop />
      <SayfaMeta />

      <Suspense fallback={<Yukleniyor />}>
        <Routes>
          <Route path="/"           element={<App />} />
          <Route path="/menu"       element={<MenuSayfasi />} />
          <Route path="/iletisim"   element={<Iletisim />} />
          <Route path="/hakkimizda" element={<Hakkimizda />} />
          <Route path="/franchise"  element={<Franchise />} />

          {/* alternatif sunum — menüde link yok, elle açılıyor */}
          <Route path="/kategori-alternatif" element={<KategoriAlternatif />} />

          {/* component denemesi — menüde link yok, elle açılıyor */}
          <Route path="/deneme-component" element={<DenemeComponent />} />

          {/* Tanımsız her adres — eskiden bomboş sayfa dönüyordu */}
          <Route path="*" element={<Bulunamadi />} />
        </Routes>
      </Suspense>
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Root />
    </BrowserRouter>
  </StrictMode>,
)
