import { Link } from 'react-router'
import PageHeader from '../components/PageHeader'
import PixelPanel from '../components/PixelPanel'
import { siteConfig } from '../config/site'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

export default function About() {
  useDocumentMeta(
    'Tentang dan Kontak — Studio Pixel Art dan Aset Game',
    'Informasi studio pixel art dan cara menghubungi untuk pemesanan aset game indie.',
  )

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Tentang"
        title="Tentang dan Kontak"
        description="Informasi studio dan jalur kontak untuk pemesanan aset game pixel art."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <PixelPanel className="p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white">Tentang studio</h2>
          <p className="mt-4 leading-relaxed text-slate-200">
            Apipi fokus membuat pixel art dan aset game untuk kebutuhan karakter,
            lingkungan, item, dan efek. Portofolio menampilkan contoh karya yang
            bisa dipakai sebagai acuan saat menyusun brief.
          </p>
          <p className="mt-4 text-sm text-slate-300">
            Lokasi: {siteConfig.location}
          </p>
        </PixelPanel>

        <PixelPanel accent className="p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white">Kontak</h2>
          <dl className="mt-4 space-y-3 text-sm text-slate-200">
            <div>
              <dt className="font-bold text-pixel-300">Nama studio</dt>
              <dd className="mt-1">{siteConfig.studioName}</dd>
            </div>
            <div>
              <dt className="font-bold text-pixel-300">WhatsApp</dt>
              <dd className="mt-1">{siteConfig.whatsappNumber}</dd>
            </div>
            <div>
              <dt className="font-bold text-pixel-300">Email</dt>
              <dd className="mt-1">{siteConfig.email}</dd>
            </div>
          </dl>
          <p className="mt-5 text-xs text-slate-300">
            Hubungi melalui WhatsApp atau email untuk mendiskusikan kebutuhan aset.
          </p>
          <Link
            to="/pesan-aset-khusus"
            className="pixel-button pixel-button--primary mt-6"
          >
            Kirim Brief
          </Link>
        </PixelPanel>
      </div>
    </div>
  )
}
