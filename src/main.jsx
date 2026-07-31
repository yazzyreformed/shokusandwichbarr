import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import './index.css'
import App from './App'
import MenuSayfasi from './pages/MenuSayfasi'
import Iletisim from './pages/Iletisim'
import Hakkimizda from './pages/Hakkimizda'
/* Sunum sayfası — sitenin parçası değil, navigasyonda yok.
   Anasayfadaki OneCikanlar bölümüne alternatif gösterimi. */
import KategoriAlternatif from './pages/KategoriAlternatif'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function Root() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route path="/"           element={<App />} />
        <Route path="/menu"       element={<MenuSayfasi />} />
        <Route path="/iletisim"   element={<Iletisim />} />
        <Route path="/hakkimizda" element={<Hakkimizda />} />

        {/* alternatif sunum — menüde link yok, elle açılıyor */}
        <Route path="/kategori-alternatif" element={<KategoriAlternatif />} />
      </Routes>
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
