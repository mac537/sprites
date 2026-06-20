<script setup lang="ts">
defineProps<{
  ownedCount: number
  totalCount: number
  completionPercentage: number
  totalSpriteDust: number
}>()
</script>

<template>
  <header
    class="flex flex-col md:flex-row items-center justify-between gap-4 mb-4 bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl border border-white/5 relative overflow-hidden"
  >
    <div class="absolute inset-0 bg-linear-to-r from-violet-600/10 to-pink-600/10 pointer-events-none"></div>

    <div class="flex items-center gap-4 relative z-10">
      <div
        class="w-14 h-14 bg-linear-to-tr from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center border-2 border-indigo-400 rotate-3"
      >
        <!-- <i class="pi pi-sparkles text-2xl text-yellow-300 animate-pulse"></i> -->
        <img src="@/assets/portable_extractor.webp"
      </div>
      <div>
        <h1 class="text-3xl sm:text-4xl font-extrabold tracking-wider text-white fortnite-title uppercase">
          Runners
          <span class="text-transparent bg-clip-text bg-linear-to-r from-violet-400 to-pink-400">
            Sprites
          </span>
        </h1>
        <!-- <p class="text-slate-400 font-medium tracking-widest uppercase text-xs sm:text-sm">
          Álbum de Extracción &amp; Trading • Temp 3 Cap 7
        </p> -->
      </div>
    </div>

    <div
      class="flex flex-wrap items-center gap-4 relative z-10 w-full md:w-auto justify-center md:justify-end"
    >
      <div class="bg-black/40 border border-white/10 px-4 py-2 rounded-lg text-center min-w-25">
        <span class="block text-xs text-slate-400 uppercase font-bold tracking-wider">Completado</span>
        <span class="text-xl font-bold text-violet-400">{{ completionPercentage }}%</span>
      </div>
      <div class="bg-black/40 border border-white/10 px-4 py-2 rounded-lg text-center min-w-25">
        <span class="block text-xs text-slate-400 uppercase font-bold tracking-wider">Tengo (Owned)</span>
        <span class="text-xl font-bold text-emerald-400">
          {{ ownedCount }}
          <span class="text-slate-500 text-sm">/ {{ totalCount }}</span>
        </span>
      </div>
      <!-- <div class="bg-black/40 border border-white/10 px-4 py-2 rounded-lg text-center min-w-25">
        <span class="block text-xs text-slate-400 uppercase font-bold tracking-wider">Sprite Dust</span>
        <span class="text-xl font-bold text-yellow-400 flex items-center justify-center gap-1">
          <i class="pi pi-bolt text-yellow-500"></i>
          {{ totalSpriteDust.toLocaleString() }}
        </span>
      </div> -->
    </div>
  </header>
</template>
