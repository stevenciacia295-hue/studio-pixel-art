import { Link } from 'react-router'
import { siteConfig } from '../config/site'

export default function Footer() {
  return (
    <footer className="mt-16 border-t-2 border-ink-800 bg-ink-900">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2">
        <div>
          <p className="pixel-tag">{siteConfig.location}</p>
          <p className="mt-3 text-lg font-bold text-white">
            {siteConfig.studioName}
          </p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-200">
            Etalase jasa pembuatan aset game bergaya pixel art untuk developer
            indie.
          </p>
        </div>
        <div className="space-y-2 text-sm text-slate-200">
          <p>
            <span className="font-bold text-pixel-300">WhatsApp: </span>
            {siteConfig.whatsappNumber}
          </p>
          <p>
            <span className="font-bold text-pixel-300">Email: </span>
            {siteConfig.email}
          </p>
          <Link
            to="/pesan-aset-khusus"
            className="inline-flex mt-2 font-bold text-accent-400 underline decoration-2 underline-offset-4"
          >
            Kirim brief lewat form
          </Link>
        </div>
      </div>
      <div className="pixel-divider" />
      <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-slate-300">
        Form brief diproses di perangkat Anda. Tidak ada login dan tidak ada
        server penyimpanan data.
      </p>
    </footer>
  )
}
