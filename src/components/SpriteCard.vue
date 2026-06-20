<script setup lang="ts">
import type { Sprite } from '@/types/sprite'
import Tag from 'primevue/tag';
import {
  getGlowClass,
  getRarityBadgeClass,
  getCircleGlowBg,
  getVariantBadgeClass,
} from '@/utils/spriteVisuals'

const props = defineProps<{
  sprite: Sprite
  owned: boolean
  // wishlisted: boolean
}>()

const emit = defineEmits<{
  toggleOwned: []
  // toggleWishlist: []
}>()

const cycleCardState = () => {
  emit('toggleOwned')
}

const cardStateClass = () => {
  if (props.owned) {
    return 'ring-2 ring-emerald-400/70 shadow-[0_0_18px_rgba(16,185,129,0.25)]'
  }

  return ''
}
</script>

<template>
  <article
    class="border rounded-2xl p-3 flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-2 relative overflow-hidden group select-none cursor-pointer"
    :class="[getGlowClass(sprite.rarity, sprite.variant), cardStateClass()]"
    role="button"
    tabindex="0"
    @click="cycleCardState"
    @keydown.enter.prevent="cycleCardState"
    @keydown.space.prevent="cycleCardState"
  >
    <!-- Overlay rareza -->
    <div class="absolute inset-0 bg-linear-to-t from-transparent to-black/30 pointer-events-none"></div>

    <!-- Cabecera -->
    <div class="flex items-center justify-between mb-2 relative z-10">
      <span
        class="text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full border bg-black/40"
        :class="getRarityBadgeClass(sprite.rarity, sprite.variant)"
      >
        {{ sprite.rarity }}
      </span>
      <span
        v-if="sprite.variant !== 'Normal'"
        class="text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full border"
        :class="getVariantBadgeClass(sprite.variant)"
      >
        {{ sprite.variant }}
      </span>
    </div>

    <!-- Imagen real del Espíritu -->
    <div class="h-32 flex items-center justify-center relative overflow-hidden rounded-xl">
      <!-- <span
        v-if="owned"
        class="absolute top-2 right-2 z-20 inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider bg-emerald-600/25 text-emerald-200 border border-emerald-400/60"
      >
        <i class="pi pi-verified text-emerald-200"></i>
        Extracted
      </span> -->

      <Tag v-if="owned" class="absolute top-2 right-2 z-20">
        <span class="text-base">Collected</span>
      </Tag>

      <div
        class="absolute w-24 h-24 rounded-full filter blur-xl opacity-30 group-hover:scale-125 transition-transform duration-500"
        :class="getCircleGlowBg(sprite.rarity, sprite.variant)"
      ></div>

      <img
        :src="sprite.image_url"
        :alt="sprite.name"
        class="w-24 h-24 object-contain relative z-10 transition-all duration-300 group-hover:scale-110 drop-shadow-[0_0_12px_rgba(255,255,255,0.25)]"
        loading="lazy"
      />
    </div>

    <!-- Información -->
    <div class="relative z-10 grow">
      <h3
        class="text-md font-black text-white uppercase tracking-wide group-hover:text-yellow-300 transition-colors line-clamp-1"
      >
        {{ sprite.name }}
      </h3>
      <!-- <span class="text-[11px] font-black uppercase text-indigo-400 tracking-wider">
        Tipo: {{ sprite.type }}
      </span> -->
      <!-- <p class="text-slate-400 text-xs mt-1.5 leading-relaxed line-clamp-3">
        {{ sprite.description }}
      </p> -->
    </div>
  </article>
</template>
