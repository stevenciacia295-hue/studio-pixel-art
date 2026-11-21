import type { CSSProperties } from 'react'

type SpriteSheetProps = {
  src: string
  frameWidth: number
  frameHeight: number
  frameCount: number
  alt: string
}

export default function SpriteSheet({
  src,
  frameWidth,
  frameHeight,
  frameCount,
  alt,
}: SpriteSheetProps) {
  const style = {
    '--sprite-width': `${frameWidth}px`,
    width: frameWidth,
    height: frameHeight,
  } as CSSProperties

  return (
    <div className="sprite-sheet-window" style={style}>
      <img
        src={src}
        alt={alt}
        className="sprite-sheet-strip"
        style={{
          width: frameWidth * frameCount,
          height: frameHeight,
          animationTimingFunction: `steps(${frameCount}, end)`,
        }}
      />
    </div>
  )
}
