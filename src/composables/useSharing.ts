import { ref } from 'vue'
import html2canvas from 'html2canvas'
import type { TradingMatch } from '@/types/sprite'
import { useSprites } from './useSprites'
import { useToast } from './useToast'
import { executeCopy } from '@/utils/clipboard'

const copiedLink = ref(false)
const copiedDiscordMarkdown = ref(false)
const showDiscordModal = ref(false)
const isExporting = ref(false)
const friendLinkInput = ref('')
const tradingMatch = ref<TradingMatch | null>(null)

async function waitForCaptureImages(element: HTMLElement, timeoutMs = 2500): Promise<void> {
  const images = Array.from(element.querySelectorAll('img'))
  if (images.length === 0) return

  const waiters = images.map(
    (img) =>
      new Promise<void>((resolve) => {
        if (img.complete && img.naturalWidth > 0) {
          resolve()
          return
        }

        const done = () => {
          img.removeEventListener('load', done)
          img.removeEventListener('error', done)
          resolve()
        }

        img.addEventListener('load', done, { once: true })
        img.addEventListener('error', done, { once: true })
      }),
  )

  await Promise.race([
    Promise.all(waiters).then(() => undefined),
    new Promise<void>((resolve) => setTimeout(resolve, timeoutMs)),
  ])
}

export function useSharing() {
  const { sprites, ownedIds, wishlistIds, ownedCount } = useSprites()
  const { showToast } = useToast()

  const generateShareUrl = () => {
    const base = window.location.origin + window.location.pathname
    const owned = ownedIds.value.length > 0 ? `?owned=${ownedIds.value.join('.')}` : ''
    const wish =
      wishlistIds.value.length > 0
        ? `${owned ? '&' : '?'}wish=${wishlistIds.value.join('.')}`
        : ''
    return `${base}${owned}${wish}`
  }

  const copyShareLink = () => {
    const url = generateShareUrl()
    if (executeCopy(url)) {
      copiedLink.value = true
      showToast('¡Enlace Copiado!', 'Compártelo en tu servidor de Discord.', 'pi-link')
      setTimeout(() => {
        copiedLink.value = false
      }, 2000)
    }
  }

  const toggleDiscordModal = () => {
    showDiscordModal.value = !showDiscordModal.value
  }

  const generateDiscordMarkdown = () => {
    const totalDust = sprites.value
      .filter((s) => ownedIds.value.includes(s.id))
      .reduce((total, s) => total + s.price, 0)

    const ownedNames = sprites.value
      .filter((s) => ownedIds.value.includes(s.id))
      .map((s) => `• ${s.name} (${s.rarity} - ${s.variant})`)

    const wishNames = sprites.value
      .filter((s) => wishlistIds.value.includes(s.id))
      .map((s) => `• ${s.name} (${s.rarity} - ${s.variant})`)

    const ownedSlice =
      ownedNames.length > 0
        ? ownedNames.slice(0, 8).join('\n') +
          (ownedNames.length > 8 ? `\n... y ${ownedNames.length - 8} más` : '')
        : '• Ninguno registrado aún.'

    const wishSlice =
      wishNames.length > 0
        ? wishNames.slice(0, 8).join('\n') +
          (wishNames.length > 8 ? `\n... y ${wishNames.length - 8} más` : '')
        : '• ¡Colección completa, no busco ninguno!'

    return `>>> **🎮 FORTNITE RUNNERS - REGISTRO DE ESPÍRITUS 🎮**

👤 *Colección Oficial de ${ownedCount.value}/${sprites.value.length} Espíritus extraídos de la isla.*
⚡ *Nivel de Energía Sprite Dust: ${totalDust.toLocaleString()} pts.*

🟩 **ESPÍRITUS DISPONIBLES PARA TRADEO (TENGO):**
${ownedSlice}

🟦 **ESPÍRITUS EN BUSCA Y CAPTURA (WISHLIST):**
${wishSlice}

🔗 **¡Haz Match de Tradeo interactivo conmigo aquí!**
${generateShareUrl()}`
  }

  const copyDiscordMarkdown = () => {
    const text = generateDiscordMarkdown()
    if (executeCopy(text)) {
      copiedDiscordMarkdown.value = true
      showToast('Markdown Copiado', 'Listo para pegar en tu chat de Discord.', 'pi-discord')
      setTimeout(() => {
        copiedDiscordMarkdown.value = false
        showDiscordModal.value = false
      }, 1500)
    }
  }

  const exportAsImage = () => {
    isExporting.value = true
    showToast('Procesando Tarjeta', 'Preparando el render de tu álbum estático...', 'pi-image')

    setTimeout(async () => {
      const captureArea = document.getElementById('capture-area')
      if (!captureArea) {
        isExporting.value = false
        return
      }

      await waitForCaptureImages(captureArea)

      html2canvas(captureArea, {
        backgroundColor: '#0c0d14',
        scale: 2,
        useCORS: true,
        imageTimeout: 3000,
        logging: false,
        onclone: (clonedDocument) => {
          const clonedCaptureArea = clonedDocument.getElementById('capture-area') as HTMLElement | null
          if (!clonedCaptureArea) return

          clonedCaptureArea.style.fontFamily =
            "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
          clonedCaptureArea.style.position = 'relative'
          clonedCaptureArea.style.top = '0'
          clonedCaptureArea.style.left = '0'
          clonedCaptureArea.style.transform = 'none'
          clonedCaptureArea.style.margin = '0'
        },
      })
        .then((canvas) => {
          const image = canvas.toDataURL('image/png')
          const link = document.createElement('a')
          link.download = `Fortnite_Sprites_${ownedCount.value}_extraidos.png`
          link.href = image
          link.click()
          showToast('¡Imagen Descargada!', 'Súbela directamente a Discord para presumir.', 'pi-image')
        })
        .catch((error) => {
          console.error('html2canvas export failed', error)
          showToast('Error', 'No se pudo generar el archivo de imagen.', 'pi-exclamation-circle')
        })
        .finally(() => {
          isExporting.value = false
        })
    }, 300)
  }

  const processFriendLink = () => {
    if (!friendLinkInput.value) {
      showToast('Enlace Vacío', 'Por favor, pega un enlace válido primero.', 'pi-exclamation-triangle')
      return
    }
    try {
      const url = new URL(friendLinkInput.value)
      const params = new URLSearchParams(url.search)
      const friendOwnedStr = params.get('owned') ?? ''
      const friendWishStr = params.get('wish') ?? ''

      const friendOwnedIds = friendOwnedStr
        .split('.')
        .map(Number)
        .filter((n) => !isNaN(n) && n > 0)
      const friendWishIds = friendWishStr
        .split('.')
        .map(Number)
        .filter((n) => !isNaN(n) && n > 0)

      const youCanGive = sprites.value.filter(
        (s) => ownedIds.value.includes(s.id) && friendWishIds.includes(s.id),
      )
      const friendCanGive = sprites.value.filter(
        (s) => friendOwnedIds.includes(s.id) && wishlistIds.value.includes(s.id),
      )

      tradingMatch.value = { youCanGive, friendCanGive }
      showToast('Match Encontrado', 'Se han analizado las colecciones perfectamente.', 'pi-sync')
    } catch {
      showToast(
        'Formato Inválido',
        'Asegúrate de pegar un enlace válido de esta app.',
        'pi-exclamation-circle',
      )
    }
  }

  const loadDemoFriend = () => {
    const origin = window.location.origin + window.location.pathname
    friendLinkInput.value = `${origin}?owned=2.8.14.20&wish=1.10.16`
    processFriendLink()
  }

  const clearMatch = () => {
    tradingMatch.value = null
    friendLinkInput.value = ''
  }

  const copyDiscordTradeMessage = () => {
    if (!tradingMatch.value) return

    const giveNames = tradingMatch.value.youCanGive.map((s) => s.name).join(', ')
    const receiveNames = tradingMatch.value.friendCanGive.map((s) => s.name).join(', ')

    const message = `>>> **💥 PROPUESTA DE INTERCAMBIO INSTANTÁNEO 💥**
🤝 He analizado nuestras listas de Espíritus en la app:
🎁 **Te ofrezco:** ${giveNames || 'Otros espíritus de mi catálogo'}
🔮 **A cambio de:** ${receiveNames || 'Tus espíritus sobrantes'}

¡Hablemos para coordinar la extracción en partida! 🎮`

    if (executeCopy(message)) {
      showToast('Mensaje de Tradeo Copiado', 'Listo para negociar en Discord.', 'pi-comments')
    }
  }

  return {
    copiedLink,
    copiedDiscordMarkdown,
    showDiscordModal,
    isExporting,
    friendLinkInput,
    tradingMatch,
    generateShareUrl,
    copyShareLink,
    toggleDiscordModal,
    generateDiscordMarkdown,
    copyDiscordMarkdown,
    exportAsImage,
    processFriendLink,
    loadDemoFriend,
    clearMatch,
    copyDiscordTradeMessage,
  }
}
