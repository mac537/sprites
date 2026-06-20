<script setup lang="ts">
import type { TradingMatch } from '@/types/sprite'

defineProps<{
  match: TradingMatch
}>()

defineEmits<{
  clear: []
  copyMessage: []
}>()
</script>

<template>
  <section
    class="bg-slate-900 border-2 border-emerald-500 p-6 rounded-2xl mb-8 relative overflow-hidden"
  >
    <div class="absolute inset-0 bg-emerald-500/5 pointer-events-none"></div>

    <div class="flex items-center justify-between mb-4">
      <h3 class="text-2xl font-black text-emerald-400 uppercase tracking-widest flex items-center gap-2">
        <i class="pi pi-sync"></i> ¡Resultados de Tradeo Encontrados!
      </h3>
      <button @click="$emit('clear')" class="text-slate-400 hover:text-white transition-colors cursor-pointer">
        <i class="pi pi-times text-xl"></i>
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="bg-black/40 border border-emerald-500/20 p-4 rounded-xl">
        <h4 class="text-sm font-black text-emerald-400 uppercase tracking-wider mb-3">
          <i class="pi pi-arrow-up-right"></i> Espíritus que tú tienes y a tu amigo le faltan (Para Dar):
        </h4>
        <ul v-if="match.youCanGive.length > 0" class="space-y-1">
          <li
            v-for="s in match.youCanGive"
            :key="s.id"
            class="flex items-center gap-2 text-sm text-slate-200"
          >
            <span class="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
            <strong class="text-white">{{ s.name }}</strong>
            <span class="text-slate-400">({{ s.rarity }} - {{ s.variant }})</span>
          </li>
        </ul>
        <p v-else class="text-slate-500 text-sm italic">
          No tienes ningún espíritu duplicado o disponible que le falte a tu amigo.
        </p>
      </div>

      <div class="bg-black/40 border border-violet-500/20 p-4 rounded-xl">
        <h4 class="text-sm font-black text-violet-400 uppercase tracking-wider mb-3">
          <i class="pi pi-arrow-down-left"></i> Espíritus que tu amigo tiene y tú buscas (Para Recibir):
        </h4>
        <ul v-if="match.friendCanGive.length > 0" class="space-y-1">
          <li
            v-for="s in match.friendCanGive"
            :key="s.id"
            class="flex items-center gap-2 text-sm text-slate-200"
          >
            <span class="w-2 h-2 rounded-full bg-violet-500 shrink-0"></span>
            <strong class="text-white">{{ s.name }}</strong>
            <span class="text-slate-400">({{ s.rarity }} - {{ s.variant }})</span>
          </li>
        </ul>
        <p v-else class="text-slate-500 text-sm italic">
          Tu amigo no tiene ningún espíritu en su colección que esté en tu Wishlist.
        </p>
      </div>
    </div>

    <div
      class="mt-4 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-3"
    >
      <span class="text-sm text-slate-300">
        <strong class="text-white">Tip de Extracción:</strong> Agregaos en Epic Games y entrad en
        escuadrones. Id a un punto de extracción seguro para realizar el traspaso físico de espíritus
        tirándolos al suelo de la isla.
      </span>
      <button
        @click="$emit('copyMessage')"
        class="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-1.5 px-4 rounded-lg text-sm transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap"
      >
        <i class="pi pi-discord"></i> Proponer por Discord
      </button>
    </div>
  </section>
</template>
