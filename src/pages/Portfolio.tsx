import { useCallback, useMemo, useRef, useState } from 'react'
import PageHeader from '../components/PageHeader'
import PixelPanel from '../components/PixelPanel'
import PortfolioModal from '../components/PortfolioModal'
import { portfolioItems } from '../data'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import type { PortfolioItem } from '../types/content'

const allCategory = 'Semua'

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState(allCategory)
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  useDocumentMeta(
    'Portofolio — Studio Pixel Art dan Aset Game',
    'Karya pixel art asli dengan filter kategori dan detail sprite.',
  )

  const categories = useMemo(
    () => [allCategory, ...new Set(portfolioItems.map((item) => item.category))],
    [],
  )

  const visibleItems = useMemo(
    () =>
      activeCategory === allCategory
        ? portfolioItems
        : portfolioItems.filter((item) => item.category === activeCategory),
    [activeCategory],
  )

  const openDetail = (item: PortfolioItem, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger
    setSelectedItem(item)
  }

  const closeDetail = useCallback(() => {
    setSelectedItem(null)
    triggerRef.current?.focus()
  }, [])

  return (
    <>
      <PageHeader
        eyebrow="Portofolio"
        title="Portofolio"
        description="Karya asli sudah terpasang. Pilih kategori, lalu buka detail untuk melihat sprite."
      />

      <div role="group" aria-label="Filter kategori" className="flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={activeCategory === category}
            onClick={() => setActiveCategory(category)}
            className={`pixel-button px-3 py-2 text-xs sm:text-sm ${
              activeCategory === category
                ? 'pixel-button--primary'
                : 'pixel-button--ghost'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item) => (
          <PixelPanel key={item.id} className="flex h-full flex-col p-5">
            <div className="flex justify-center bg-ink-950/60 p-4">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-16 w-auto max-w-full"
              />
            </div>
            <p className="pixel-tag mt-4 self-start">{item.category}</p>
            <h2 className="mt-3 text-lg font-bold text-white">{item.title}</h2>
            <p className="mt-2 flex-1 leading-relaxed text-slate-200">
              {item.summary}
            </p>
            <button
              type="button"
              onClick={(event) => openDetail(item, event.currentTarget)}
              className="pixel-button pixel-button--ghost mt-5 w-full"
            >
              Lihat detail
            </button>
          </PixelPanel>
        ))}
      </div>

      {selectedItem ? (
        <PortfolioModal item={selectedItem} onClose={closeDetail} />
      ) : null}
    </>
  )
}
