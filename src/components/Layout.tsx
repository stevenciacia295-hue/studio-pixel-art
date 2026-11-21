import { Outlet } from 'react-router'
import Footer from './Footer'
import Header from './Header'

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <a className="skip-link" href="#main-content">
        Lewati ke konten utama
      </a>
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        aria-label="Konten utama"
        className="mx-auto w-full max-w-6xl flex-1 px-4 py-10"
      >
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
