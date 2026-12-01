import { Link } from 'react-router'
import PageHeader from '../components/PageHeader'
import PixelPanel from '../components/PixelPanel'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

export default function NotFound() {
  useDocumentMeta(
    '404 — Halaman tidak ditemukan | Studio Pixel Art dan Aset Game',
    'Halaman yang Anda cari tidak tersedia.',
  )

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Error 404"
        title="Halaman tidak ditemukan"
        description="Halaman yang Anda cari tidak tersedia."
      />
      <PixelPanel className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
        <img
          src="/assets/portfolio/karakter-slime.png"
          alt="Karakter slime Apipi Studio"
          className="h-24 w-auto"
        />
        <div>
          <h2 className="text-xl font-bold text-white">
            Kembali ke jalur pemesanan
          </h2>
          <p className="mt-2 leading-relaxed text-slate-200">
            Gunakan tautan di bawah untuk melihat beranda atau langsung mengirim
            brief aset.
          </p>
          <div className="mt-5 flex flex-wrap gap-4">
            <Link to="/" className="pixel-button pixel-button--ghost">
              Kembali ke beranda
            </Link>
            <Link
              to="/pesan-aset-khusus"
              className="pixel-button pixel-button--primary"
            >
              Kirim Brief
            </Link>
          </div>
        </div>
      </PixelPanel>
    </div>
  )
}
