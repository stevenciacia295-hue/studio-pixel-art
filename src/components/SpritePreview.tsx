import type { SpriteVariant } from '../types/content'

const frames: readonly (readonly string[])[] = [
  [
    '00111100',
    '01111110',
    '00100100',
    '00111100',
    '01111110',
    '01011010',
    '00100100',
    '01100110',
  ],
  [
    '00111100',
    '01111110',
    '00100100',
    '00111100',
    '01111110',
    '01011010',
    '01100110',
    '10000001',
  ],
  [
    '00111100',
    '01111110',
    '00100100',
    '00111100',
    '01111110',
    '01011010',
    '10000001',
    '01000010',
  ],
  [
    '00111100',
    '01111110',
    '00100100',
    '00111100',
    '01111110',
    '01011010',
    '00100100',
    '01100110',
  ],
]

const fillClasses: Record<SpriteVariant, string> = {
  idle: 'bg-pixel-400',
  walk: 'bg-pixel-300',
  attack: 'bg-accent-400',
}

type SpritePreviewProps = {
  variant?: SpriteVariant
  className?: string
}

export default function SpritePreview({
  variant = 'walk',
  className = '',
}: SpritePreviewProps) {
  return (
    <figure
      className={`pixel-art flex flex-col items-center gap-3 ${className}`.trim()}
    >
      <div
        className="sprite-window"
        role="img"
        aria-label="Animasi sprite placeholder"
      >
        <div className="sprite-strip">
          {frames.map((frame, frameIndex) => (
            <div className="sprite-frame" key={frameIndex}>
              {frame.flatMap((row, rowIndex) =>
                [...row].map((cell, columnIndex) => (
                  <span
                    key={`${rowIndex}-${columnIndex}`}
                    className={`pixel-art__cell ${
                      cell === '1' ? fillClasses[variant] : ''
                    }`}
                  />
                )),
              )}
            </div>
          ))}
        </div>
      </div>
      <figcaption className="pixel-art__label">
        PLACEHOLDER, ganti dengan karya asli
      </figcaption>
    </figure>
  )
}
