export type SpriteType =
  | 'Water'
  | 'Earth'
  | 'Fire'
  | 'Duck'
  | 'Ghost'
  | 'Demon'
  | 'King'
  | 'Punk'
  | 'Dream'
  | 'Zero Point'
  | 'The Burnt Peanut'

export type SpriteRarity = 'Rare' | 'Epic' | 'Legendary' | 'Mythic' | 'Special'

export type SpriteVariant = 'Normal' | 'Gold' | 'Gummy' | 'Galaxy'

export interface Sprite {
  id: number
  name: string
  type: SpriteType
  rarity: SpriteRarity
  variant: SpriteVariant
  description: string
  image_url: string
  price: number
}

export interface SpriteFilters {
  search: string
  rarity: 'All' | SpriteRarity
  variant: 'All' | SpriteVariant
  ownedStatus: 'All' | 'Owned' | 'NotOwned' | 'Wishlist'
  sortBy: 'rarity-desc' | 'rarity-asc' | 'name-asc'
}

export interface TradingMatch {
  youCanGive: Sprite[]
  friendCanGive: Sprite[]
}

export interface ToastState {
  show: boolean
  title: string
  msg: string
  icon: string
}
