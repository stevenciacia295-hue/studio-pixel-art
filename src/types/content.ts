export type SpriteVariant = 'idle' | 'walk' | 'attack'

export type SpriteSheet = {
  src: string
  frameWidth: number
  frameHeight: number
  frameCount: number
}

export type Service = {
  id: string
  title: string
  description: string
  variant: SpriteVariant
  image: string
}

export type PortfolioItem = {
  id: string
  title: string
  category: string
  summary: string
  details: string
  variant: SpriteVariant
  image: string
  sprite?: SpriteSheet
  tags: string[]
}

export type AssetPackage = {
  id: string
  name: string
  description: string
  includes: string[]
  priceLabel: string
  itchIoUrl: string
}
