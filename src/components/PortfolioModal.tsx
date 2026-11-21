import { useEffect, useId, useRef } from 'react'
import type { PortfolioItem } from '../types/content'
import SpriteSheet from './SpriteSheet'

type PortfolioModalProps = {
  item: PortfolioItem
  onClose: () => void
}

const focusableSelector = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')

export default function PortfolioModal({
  item,
  onClose,
}: PortfolioModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const titleId = useId()
  const descriptionId = useId()

  useEffect(() => {
    closeButtonRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab') {
        return
      }

      const dialog = dialogRef.current
      if (!dialog) {
        return
      }

      const focusableElements = Array.from(
        dialog.querySelectorAll<HTMLElement>(focusableSelector),
      )
      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (!firstElement || !lastElement) {
        event.preventDefault()
        dialog.focus()
        return
      }

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/90 p-4">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        tabIndex={-1}
        className="pixel-panel max-h-[85vh] w-full max-w-2xl overflow-y-auto p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="pixel-tag">{item.category}</p>
            <h2 id={titleId} className="mt-3 text-2xl font-bold text-white">
              {item.title}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup detail karya"
            className="pixel-button pixel-button--ghost shrink-0 px-3 py-2 text-sm"
          >
            Tutup
          </button>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-[auto_1fr] sm:items-start">
          <figure className="flex flex-col items-center gap-3">
            {item.sprite ? (
              <SpriteSheet
                src={item.sprite.src}
                frameWidth={item.sprite.frameWidth}
                frameHeight={item.sprite.frameHeight}
                frameCount={item.sprite.frameCount}
                alt={`Animasi ${item.title}`}
              />
            ) : (
              <img
                src={item.image}
                alt={item.title}
                className="h-48 w-auto max-w-full"
              />
            )}
            <figcaption className="pixel-art__label">{item.title}</figcaption>
          </figure>
          <div>
            <p id={descriptionId} className="leading-relaxed text-slate-200">
              {item.summary}
            </p>
            <p className="mt-4 leading-relaxed text-slate-200">{item.details}</p>
            <ul className="mt-5 space-y-2 text-sm text-slate-300">
              {item.tags.map((tag) => (
                <li key={tag}>— {tag}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
