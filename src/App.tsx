import { Route, Routes } from 'react-router'
import Layout from './components/Layout'
import About from './pages/About'
import Brief from './pages/Brief'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Packages from './pages/Packages'
import Portfolio from './pages/Portfolio'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/portofolio" element={<Portfolio />} />
        <Route path="/paket-aset" element={<Packages />} />
        <Route path="/pesan-aset-khusus" element={<Brief />} />
        <Route path="/tentang" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
