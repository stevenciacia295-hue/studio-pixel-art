import type { ReactNode } from 'react'

type PixelPanelProps = {
  children: ReactNode
  className?: string
  accent?: boolean
}

export default function PixelPanel({
  children,
  className = '',
  accent = false,
}: PixelPanelProps) {
  const classes = [
    'pixel-panel',
    accent ? 'pixel-panel--accent' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return <div className={classes}>{children}</div>
}
