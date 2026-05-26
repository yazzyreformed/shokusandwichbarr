import { StrictMode, useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import './index.css'
import App from './App'
import MenuSayfasi from './pages/MenuSayfasi'
import Iletisim from './pages/Iletisim'
import Hakkimizda from './pages/Hakkimizda'
import Loader from './components/Loader'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function Root() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      <ScrollToTop />

      {/* Sadece ilk yüklemede loader */}
      {!loaded && <Loader onDone={() => setLoaded(true)} />}

      <Routes>
        <Route path="/"           element={<App />} />
        <Route path="/menu"       element={<MenuSayfasi />} />
        <Route path="/iletisim"   element={<Iletisim />} />
        <Route path="/hakkimizda" element={<Hakkimizda />} />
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
