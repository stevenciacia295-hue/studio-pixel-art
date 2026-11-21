import { Link } from 'react-router'
import PixelPanel from '../components/PixelPanel'
import SpriteSheet from '../components/SpriteSheet'
import { portfolioItems, services } from '../data'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { siteConfig } from '../config/site'

const featuredIds = ['karakter-ksatria', 'efek-ledakan', 'adegan-dungeon']
const featuredWorks = portfolioItems.filter((item) =>
  featuredIds.includes(item.id),
)
const heroSprite = portfolioItems.find(
  (item) => item.id === 'karakter-ksatria',
)?.sprite

const steps = [
  {
    title: 'Kirim brief',
    description:
      'Isi form singkat, lalu pilih WhatsApp, salin teks, atau email. Website ini tidak menyimpan data ke server.',
  },
  {
    title: 'Diskusi detail',
    description:
      'Perjelas gaya visual, jenis aset, format file, dan kebutuhan proyek Anda.',
  },
  {
    title: 'Terima aset',
    description:
      'Setelah detail disepakati, aset disiapkan sesuai brief yang sudah disampaikan.',
  },
]

export default function Home() {
  useDocumentMeta(
    'Studio Pixel Art dan Aset Game',
    'Etalase dan jalur pemesanan aset game pixel art untuk developer indie di Batam dan sekitarnya.',
  )

  return (
    <div className="space-y-16">
      <section
        aria-labelledby="hero-heading"
        className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center"
      >
        <div>
          <p className="pixel-tag">Jasa aset game pixel art</p>
          <h1
            id="hero-heading"
            className="mt-4 text-4xl font-bold leading-tight text-white sm:text-5xl"
          >
            Aset pixel art untuk ide game indie Anda.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-200">
            Etalase dan jalur pemesanan aset game bergaya pixel art, melayani
            developer indie di {siteConfig.location}.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/pesan-aset-khusus"
              className="pixel-button pixel-button--primary px-6 py-4 text-base"
            >
              Pesan Aset Khusus
            </Link>
            <Link
              to="/portofolio"
              className="pixel-button pixel-button--ghost px-6 py-4 text-base"
            >
              Lihat Portofolio
            </Link>
          </div>
          <p className="mt-5 text-sm text-slate-300">
            Jalur tercepat: kirim brief lewat tombol utama di atas atau di
            navigasi.
          </p>
        </div>
        <div className="flex justify-center">
          {heroSprite ? (
            <figure className="flex flex-col items-center gap-3">
              <SpriteSheet
                src={heroSprite.src}
                frameWidth={heroSprite.frameWidth}
                frameHeight={heroSprite.frameHeight}
                frameCount={heroSprite.frameCount}
                alt="Animasi karakter ksatria"
              />
              <figcaption className="pixel-art__label">Karakter ksatria</figcaption>
            </figure>
          ) : null}
        </div>
      </section>

      <section aria-labelledby="works-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="pixel-tag">Karya asli</p>
            <h2
              id="works-heading"
              className="mt-3 text-3xl font-bold text-white"
            >
              Contoh karya asli
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-slate-200">
              Karakter, efek, dan lingkungan yang dibuat Apipi.
            </p>
          </div>
          <Link
            to="/portofolio"
            className="pixel-button pixel-button--ghost"
          >
            Semua karya
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredWorks.map((work) => (
            <PixelPanel key={work.id} className="flex h-full flex-col p-5">
              <div className="flex h-32 justify-center bg-ink-950/60 p-4">
                <img
                  src={work.image}
                  alt={work.title}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>
              <p className="pixel-tag mt-4 self-start">{work.category}</p>
              <h3 className="mt-3 text-lg font-bold text-white">
                {work.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-200">
                {work.summary}
              </p>
            </PixelPanel>
          ))}
        </div>
      </section>

      <div className="pixel-divider" />

      <section aria-labelledby="services-heading">
        <p className="pixel-tag">Layanan</p>
        <h2
          id="services-heading"
          className="mt-3 text-3xl font-bold text-white"
        >
          Layanan yang tersedia
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-slate-200">
          Pilihan aset yang dapat disiapkan melalui jalur pemesanan khusus.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <PixelPanel key={service.id} className="flex flex-col p-5">
              <div className="flex justify-center bg-ink-950/60 p-3">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="h-16 w-full object-contain"
                />
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">
                {service.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-200">
                {service.description}
              </p>
            </PixelPanel>
          ))}
        </div>
      </section>

      <section aria-labelledby="process-heading">
        <p className="pixel-tag">Cara kerja</p>
        <h2
          id="process-heading"
          className="mt-3 text-3xl font-bold text-white"
        >
          Cara kerja
        </h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title}>
              <PixelPanel className="h-full p-5">
                <span
                  aria-hidden="true"
                  className="pixel-tag text-base"
                >
                  {index + 1}
                </span>
                <h3 className="mt-3 text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  {step.description}
                </p>
              </PixelPanel>
            </li>
          ))}
        </ol>
      </section>

      <PixelPanel accent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <h2 className="text-2xl font-bold text-white">Siap kirim brief?</h2>
          <p className="mt-2 text-sm text-slate-200">
            Form singkat, tanpa login, tanpa server.
          </p>
        </div>
        <Link
          to="/pesan-aset-khusus"
          className="pixel-button pixel-button--primary"
        >
          Pesan Aset Khusus
        </Link>
      </PixelPanel>
    </div>
  )
}
