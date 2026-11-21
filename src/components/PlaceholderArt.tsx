import type { SpriteVariant } from '../types/content'

const patterns: Record<SpriteVariant, readonly string[]> = {
  idle: [
    '00111100',
    '01111110',
    '00100100',
    '00111100',
    '01111110',
    '01011010',
    '00100100',
    '01100110',
  ],
  walk: [
    '00111100',
    '01111110',
    '00100100',
    '00111100',
    '01111110',
    '01011010',
    '01100110',
    '10000001',
  ],
  attack: [
    '00111100',
    '11111111',
    '00100100',
    '00111100',
    '01111110',
    '01011010',
    '10000001',
    '01000010',
  ],
}

const fillClasses: Record<SpriteVariant, string> = {
  idle: 'bg-pixel-400',
  walk: 'bg-pixel-300',
  attack: 'bg-accent-400',
}

type PlaceholderArtProps = {
  variant?: SpriteVariant
  label?: string
  className?: string
}

export default function PlaceholderArt({
  variant = 'idle',
  label = 'PLACEHOLDER, ganti dengan karya asli',
  className = '',
}: PlaceholderArtProps) {
  const pattern = patterns[variant]
  const fillClass = fillClasses[variant]

  return (
    <figure
      className={`pixel-art flex flex-col items-center gap-3 ${className}`.trim()}
    >
      <div
        className="pixel-art__grid"
        role="img"
        aria-label="Contoh sprite pixel art placeholder"
      >
        {pattern.flatMap((row, rowIndex) =>
          [...row].map((cell, columnIndex) => (
            <span
              key={`${rowIndex}-${columnIndex}`}
              className={`pixel-art__cell ${cell === '1' ? fillClass : ''}`}
            />
          )),
        )}
      </div>
      <figcaption className="pixel-art__label">{label}</figcaption>
    </figure>
  )
}
