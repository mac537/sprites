<script setup lang="ts">
import type { Sprite } from '@/types/sprite'
import {
  getCircleGlowBg,
  getGlowClass,
} from '@/utils/spriteVisuals'

defineProps<{
  sprites: Sprite[]
  ownedIds: number[]
  // wishlistIds: number[]
  ownedCount: number
  totalCount: number
  completionPercentage: number
  totalSpriteDust: number
}>()

function isOwned(id: number, ownedIds: number[]) {
  return ownedIds.includes(id)
}

function cardStateStyle(id: number, ownedIds: number[]) {
  if (isOwned(id, ownedIds)) {
    return {
      boxShadow: '0 0 18px rgba(16,185,129,0.25)',
      outline: '2px solid rgba(52, 211, 153, 0.7)',
      outlineOffset: '0px',
      opacity: 1,
    }
  }

  return { opacity: 0.55 }
}

function rarityBadgeStyle(rarity: Sprite['rarity']) {
  if (rarity === 'Special') {
    return {
      background:
        'linear-gradient(135deg,#ef4444 0%,#f59e0b 18%,#eab308 36%,#22c55e 54%,#3b82f6 72%,#8b5cf6 86%,#ec4899 100%)',
      borderColor: 'rgba(255,255,255,0.35)',
      color: '#111827',
      boxShadow: '0 0 14px rgba(255,255,255,0.2)',
    }
  }

  const map: Record<Sprite['rarity'], Record<string, string>> = {
    Rare: {
      background: 'rgba(37, 99, 235, 0.2)',
      borderColor: 'rgba(96, 165, 250, 0.35)',
      color: '#60a5fa',
    },
    Epic: {
      background: 'rgba(109, 40, 217, 0.2)',
      borderColor: 'rgba(196, 181, 253, 0.35)',
      color: '#c4b5fd',
    },
    Legendary: {
      background: 'rgba(194, 65, 12, 0.2)',
      borderColor: 'rgba(251, 146, 60, 0.35)',
      color: '#fb923c',
    },
    Mythic: {
      background: 'rgba(234, 179, 8, 0.25)',
      borderColor: 'rgba(250, 204, 21, 0.4)',
      color: '#fde047',
    },
    Special: {
      background: 'rgba(236, 72, 153, 0.2)',
      borderColor: 'rgba(244, 114, 182, 0.35)',
      color: '#f9a8d4',
    },
  }

  return map[rarity]
}

function variantBadgeStyle(variant: Sprite['variant']) {
  const map: Record<Sprite['variant'], Record<string, string>> = {
    Normal: {
      background: 'rgba(255,255,255,0.1)',
      borderColor: 'rgba(255,255,255,0.2)',
      color: '#ffffff',
    },
    Gold: {
      background: 'linear-gradient(135deg, rgba(250,204,21,0.28), rgba(251,146,60,0.18))',
      borderColor: 'rgba(252, 211, 77, 0.45)',
      color: '#fef08a',
      boxShadow: '0 0 12px rgba(250,204,21,0.25)',
    },
    Gummy: {
      background: 'linear-gradient(135deg, rgba(244,114,182,0.26), rgba(168,85,247,0.16))',
      borderColor: 'rgba(249, 168, 212, 0.45)',
      color: '#fbcfe8',
      boxShadow: '0 0 12px rgba(244,114,182,0.25)',
    },
    Galaxy: {
      background: 'linear-gradient(135deg, rgba(99,102,241,0.3), rgba(236,72,153,0.18))',
      borderColor: 'rgba(165, 180, 252, 0.45)',
      color: '#e0e7ff',
      boxShadow: '0 0 14px rgba(99,102,241,0.32)',
    },
  }

  return map[variant]
}
// function inWishlist(id: number, wishlistIds: number[]) {
//   return wishlistIds.includes(id)
// }
</script>

<template>
  <!-- Área oculta exclusiva para exportar como imagen -->
  <div
    id="capture-area"
    class="fixed top-0 left-0 w-200 bg-[#0c0d14] border-4 border-indigo-500/60 p-8 text-white rounded-3xl"
    style="
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      background-color: #0c0d14;
      color: #ffffff;
      border-color: rgba(99, 102, 241, 0.6);
      transform: translateX(-9999px) translateY(-9999px);
    "
  >
    <!-- Cabecera de la tarjeta exportable -->
    <div class="flex items-center justify-between border-b pb-6 mb-6" style="border-bottom-color: rgba(255, 255, 255, 0.1)">
      <div>
        <h1
          class="text-3xl font-black uppercase tracking-wider text-white"
          style="font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;"
        >
          RUNNERS <span style="color: #a78bfa">SPRITES</span>
        </h1>
        <p class="text-xs tracking-widest uppercase" style="color: #94a3b8">
          Álbum de Colección &amp; Intercambios oficiales
        </p>
      </div>
      <div class="text-right">
        <div class="text-xs uppercase font-bold" style="color: #94a3b8">Progreso del Álbum</div>
        <div class="text-2xl font-black" style="color: #34d399">{{ completionPercentage }}% Completado</div>
      </div>
    </div>

    <!-- Resumen en cifras -->
    <div class="grid grid-cols-1 gap-4 mb-6">
      <div
        class="border p-4 rounded-xl text-center"
        style="background-color: rgba(0, 0, 0, 0.4); border-color: rgba(255, 255, 255, 0.05)"
      >
        <span class="block text-xs uppercase font-semibold" style="color: #94a3b8">Extraídos</span>
        <span class="text-xl font-bold" style="color: #34d399">{{ ownedCount }} / {{ totalCount }}</span>
      </div>
      <!-- <div
        class="border p-4 rounded-xl text-center"
        style="background-color: rgba(0, 0, 0, 0.4); border-color: rgba(255, 255, 255, 0.05)"
      >
        <span class="block text-xs uppercase font-semibold" style="color: #94a3b8">En Wishlist</span>
        <span class="text-xl font-bold" style="color: #38bdf8">{{ wishlistIds.length }}</span>
      </div> -->
      <!-- <div
        class="border p-4 rounded-xl text-center"
        style="background-color: rgba(0, 0, 0, 0.4); border-color: rgba(255, 255, 255, 0.05)"
      >
        <span class="block text-xs uppercase font-semibold" style="color: #94a3b8">Sprite Dust Acumulado</span>
        <span class="text-xl font-bold" style="color: #facc15">{{ totalSpriteDust.toLocaleString() }}</span>
      </div> -->
    </div>

    <!-- Grid de cards replicando el diseño visual principal -->
    <div class="grid grid-cols-3 gap-3">
      <article
        v-for="s in sprites"
        :key="'export-' + s.id"
        class="border rounded-2xl p-3 flex flex-col justify-between relative overflow-hidden"
        :class="[getGlowClass(s.rarity, s.variant)]"
        :style="cardStateStyle(s.id, ownedIds)"
      >
        <div class="absolute inset-0 bg-linear-to-t from-transparent to-black/30 pointer-events-none"></div>

        <div class="flex items-center justify-between mb-2 relative z-10">
          <span
            class="text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full border bg-black/40"
            :style="rarityBadgeStyle(s.rarity)"
          >
            {{ s.rarity }}
          </span>
          <span
            v-if="s.variant !== 'Normal'"
            class="text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full border"
            :style="variantBadgeStyle(s.variant)"
          >
            {{ s.variant }}
          </span>
        </div>

        <div class="h-28 flex items-center justify-center relative overflow-hidden rounded-xl">
          <span
            v-if="isOwned(s.id, ownedIds)"
            class="absolute top-1.5 right-1.5 z-20 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[8px] font-black uppercase tracking-wide bg-emerald-600/25 text-emerald-200 border border-emerald-400/60"
          >
            Collected
          </span>

          <div
            class="absolute w-20 h-20 rounded-full blur-xl opacity-30"
            :class="getCircleGlowBg(s.rarity, s.variant)"
          ></div>

          <img
            :src="s.image_url"
            :alt="s.name"
            class="w-20 h-20 object-contain relative z-10 drop-shadow-[0_0_12px_rgba(255,255,255,0.25)]"
            loading="lazy"
          />
        </div>

        <div class="relative z-10 grow mt-2">
          <h3 class="text-xs font-black text-white uppercase tracking-wide line-clamp-1">
            {{ s.name }}
          </h3>
        </div>
      </article>
    </div>

    <!-- Pie de firma -->
    <div
      class="border-t mt-6 pt-4 flex items-center justify-between text-xs"
      style="border-top-color: rgba(255, 255, 255, 0.1); color: #64748b"
    >
      <div>Generado automáticamente con Fortnite Sprites Web App</div>
      <div class="font-bold" style="color: #a78bfa">¡Sincroniza tus intercambios hoy!</div>
    </div>
  </div>
</template>
