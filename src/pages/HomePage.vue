<script setup lang="ts">
import { onMounted } from 'vue'
import AppHeader from '@/components/AppHeader.vue'
import SharingPanel from '@/components/SharingPanel.vue'
// import TradingTerminal from '@/components/TradingTerminal.vue'
import TradingMatchBanner from '@/components/TradingMatchBanner.vue'
import SpriteFiltersBar from '@/components/SpriteFiltersBar.vue'
import SpriteCard from '@/components/SpriteCard.vue'
import DiscordModal from '@/components/DiscordModal.vue'
import CaptureArea from '@/components/CaptureArea.vue'
import ToastNotification from '@/components/ToastNotification.vue'
import { useSprites } from '@/composables/useSprites'
import { useFilters } from '@/composables/useFilters'
import { useSharing } from '@/composables/useSharing'
import { useToast } from '@/composables/useToast'

const {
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
} = useSprites()

const { filters, filteredSprites } = useFilters()

const {
  copiedLink,
  copiedDiscordMarkdown,
  showDiscordModal,
  isExporting,
  friendLinkInput,
  tradingMatch,
  generateDiscordMarkdown,
  copyShareLink,
  toggleDiscordModal,
  copyDiscordMarkdown,
  exportAsImage,
  processFriendLink,
  loadDemoFriend,
  clearMatch,
  copyDiscordTradeMessage,
} = useSharing()

const { toast } = useToast()

onMounted(() => {
  initFromStorage()
})
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12">
    <!-- HEADER -->
    <AppHeader
      :owned-count="ownedCount"
      :total-count="sprites.length"
      :completion-percentage="completionPercentage"
      :total-sprite-dust="totalSpriteDust"
    />

    <!-- DASHBOARD DE ACCIONES -->
    <section class="grid grid-cols-1 lg:grid-cols-1 gap-6 mb-4">
      <SharingPanel
        :copied-link="copiedLink"
        :is-exporting="isExporting"
        @copy-share-link="copyShareLink"
        @export-as-image="exportAsImage"
        @open-discord-modal="toggleDiscordModal"
      />
      <!-- <TradingTerminal
        :model-value="friendLinkInput"
        @update:model-value="friendLinkInput = $event"
        @process-link="processFriendLink"
        @load-demo="loadDemoFriend"
      /> -->
    </section>

    <!-- BANNER DE TRADEO ACTIVO -->
    <TradingMatchBanner
      v-if="tradingMatch"
      :match="tradingMatch"
      @clear="clearMatch"
      @copy-message="copyDiscordTradeMessage"
    />

    <!-- FILTROS -->
    <SpriteFiltersBar v-model="filters" />

    <!-- GRID DE SPRITES -->
    <main
      v-if="filteredSprites.length > 0"
      class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2"
    >
      <SpriteCard
        v-for="s in filteredSprites"
        :key="s.id"
        :sprite="s"
        :owned="isOwned(s.id)"
        :wishlisted="inWishlist(s.id)"
        @toggle-owned="toggleOwned(s.id)"
        @toggle-wishlist="toggleWishlist(s.id)"
      />
    </main>

    <!-- ESTADO VACÍO -->
    <div
      v-else
      class="bg-slate-900/40 border border-white/5 p-12 rounded-2xl text-center max-w-lg mx-auto my-12"
    >
      <i class="pi pi-search text-5xl text-slate-600 mb-4 block"></i>
      <h3 class="text-xl font-bold text-white mb-2">No se encontraron espíritus</h3>
      <p class="text-slate-400 text-sm">
        Prueba a ajustar tu búsqueda de texto o desactiva algunos de los filtros seleccionados.
      </p>
    </div>

    <!-- ÁREA DE CAPTURA PARA EXPORTAR -->
    <CaptureArea
      :sprites="sprites"
      :owned-ids="ownedIds"
      :wishlist-ids="wishlistIds"
      :owned-count="ownedCount"
      :total-count="sprites.length"
      :completion-percentage="completionPercentage"
      :total-sprite-dust="totalSpriteDust"
    />
  </div>

  <!-- MODAL DISCORD -->
  <DiscordModal
    :show="showDiscordModal"
    :markdown="generateDiscordMarkdown()"
    :copied="copiedDiscordMarkdown"
    @close="toggleDiscordModal"
    @copy="copyDiscordMarkdown"
  />

  <!-- TOAST -->
  <ToastNotification :toast="toast" />
</template>
