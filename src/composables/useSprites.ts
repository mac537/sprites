import { ref, computed } from 'vue'
import type { Sprite, SpriteRarity, SpriteType, SpriteVariant } from '@/types/sprite'
import spritesDataJson from '@/assets/sprites.json'
import { useToast } from './useToast'

type RawSprite = Omit<Sprite, 'price' | 'image_url'> & { image_url: string }

const spriteImageModules = import.meta.glob('/src/assets/sprites/*.png', {
  eager: true,
  import: 'default',
}) as Record<string, string>

function resolveImageUrl(imageUrl: string): string {
  const fileName = imageUrl.split('/').pop()
  if (!fileName) return imageUrl

  const resolved = spriteImageModules[`/src/assets/sprites/${fileName}`]
  return resolved ?? imageUrl
}

function getSpritePrice(rarity: SpriteRarity, type: SpriteType, variant: SpriteVariant): number {
  if (rarity === 'Mythic') return 7500

  if (rarity === 'Special') {
    if (type === 'Water' || type === 'Earth' || type === 'Fire') return 4000
    if (type === 'Duck' || type === 'Ghost' || type === 'Demon') return 6000
    if (type === 'King' || type === 'Punk' || type === 'Dream') return 10000
    return 7500
  }

  if (rarity === 'Rare') {
    return variant === 'Normal' ? 100 : 4000
  }

  if (rarity === 'Epic') {
    return variant === 'Normal' ? 3000 : 6000
  }

  return variant === 'Normal' ? 5000 : 10000
}

const SPRITES_DATA: Sprite[] = (spritesDataJson as RawSprite[]).map((sprite) => ({
  ...sprite,
  image_url: resolveImageUrl(sprite.image_url),
  price: getSpritePrice(sprite.rarity, sprite.type, sprite.variant),
}))

// Estado singleton a nivel de módulo
const sprites = ref<Sprite[]>(SPRITES_DATA)
const ownedIds = ref<number[]>([])
const wishlistIds = ref<number[]>([])

function persistOwned() {
  localStorage.setItem('fortnite-sprites-owned', JSON.stringify(ownedIds.value))
}
function persistWishlist() {
  localStorage.setItem('fortnite-sprites-wish', JSON.stringify(wishlistIds.value))
}

export function useSprites() {
  const { showToast } = useToast()

  const ownedCount = computed(() => ownedIds.value.length)

  const completionPercentage = computed(() => {
    if (sprites.value.length === 0) return 0
    return Math.round((ownedCount.value / sprites.value.length) * 100)
  })

  const totalSpriteDust = computed(() =>
    sprites.value
      .filter((s) => ownedIds.value.includes(s.id))
      .reduce((total, s) => total + s.price, 0),
  )

  const isOwned = (id: number) => ownedIds.value.includes(id)
  const inWishlist = (id: number) => wishlistIds.value.includes(id)

  const toggleOwned = (id: number) => {
    const idx = ownedIds.value.indexOf(id)
    if (idx > -1) {
      ownedIds.value.splice(idx, 1)
      showToast('Espíritu Archivado', 'Se ha removido el espíritu de tu inventario.', 'pi-info-circle')
    } else {
      ownedIds.value.push(id)
      const wishIdx = wishlistIds.value.indexOf(id)
      if (wishIdx > -1) wishlistIds.value.splice(wishIdx, 1)
      showToast('¡Espíritu Extraído!', 'Se ha registrado en tu colección con éxito.', 'pi-check-circle')
    }
    persistOwned()
    persistWishlist()
  }

  const toggleWishlist = (id: number) => {
    const idx = wishlistIds.value.indexOf(id)
    if (idx > -1) {
      wishlistIds.value.splice(idx, 1)
      showToast('Removido de Deseos', 'Se removió de tu wishlist.', 'pi-info-circle')
    } else {
      wishlistIds.value.push(id)
      const ownedIdx = ownedIds.value.indexOf(id)
      if (ownedIdx > -1) ownedIds.value.splice(ownedIdx, 1)
      showToast('Búsqueda Activada', 'Añadido a tu wishlist de intercambio.', 'pi-star-fill')
    }
    persistOwned()
    persistWishlist()
  }

  const initFromStorage = () => {
    const urlParams = new URLSearchParams(window.location.search)
    const sharedOwned = urlParams.get('owned')
    const sharedWish = urlParams.get('wish')

    if (sharedOwned || sharedWish) {
      if (sharedOwned) ownedIds.value = sharedOwned.split('.').map(Number).filter((n) => !isNaN(n))
      if (sharedWish) wishlistIds.value = sharedWish.split('.').map(Number).filter((n) => !isNaN(n))
      showToast('Colección Cargada', 'Estás viendo una configuración compartida por URL.', 'pi-share-alt')
    } else {
      const savedOwned = localStorage.getItem('fortnite-sprites-owned')
      const savedWish = localStorage.getItem('fortnite-sprites-wish')
      if (savedOwned) ownedIds.value = JSON.parse(savedOwned)
      if (savedWish) wishlistIds.value = JSON.parse(savedWish)
    }
  }

  return {
    sprites,
    ownedIds,
    wishlistIds,
    ownedCount,
    completionPercentage,
    totalSpriteDust,
    isOwned,
    inWishlist,
    toggleOwned,
    toggleWishlist,
    initFromStorage,
  }
}
