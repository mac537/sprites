<script setup lang="ts">
defineProps<{
  copiedLink: boolean
  isExporting: boolean
}>()

defineEmits<{
  copyShareLink: []
  exportAsImage: []
  openDiscordModal: []
}>()
</script>

<template>
  <div
    class="lg:col-span-2 bg-slate-900/40 border border-white/5 p-6 rounded-2xl flex flex-col justify-between relative overflow-hidden"
  >
    <div class="absolute -right-12 -bottom-12 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl"></div>
    <div class="mb-4">
      <h2 class="text-xl font-black text-white uppercase tracking-wider flex items-center gap-2 mb-2">
        <i class="pi pi-discord text-[#5865F2]"></i> Compartir Colección &amp; Álbum
      </h2>
      <p class="text-slate-300 text-sm mb-4 leading-relaxed">
        Genera un enlace instantáneo o descarga una imagen de tu progreso para fardar con tus amigos
        en Discord. El enlace codifica tu inventario dinámicamente: ¡no requiere bases de datos ni
        registros!
      </p>
    </div>

    <div class="flex flex-col sm:flex-row gap-3">
      <button
        @click="$emit('copyShareLink')"
        class="relative group overflow-hidden bg-linear-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 fortnite-slant cursor-pointer select-none"
      >
        <span class="fortnite-slant-reverse flex items-center gap-2">
          <i class="pi" :class="copiedLink ? 'pi-check' : 'pi-link'"></i>
          {{ copiedLink ? '¡Enlace Copiado!' : 'Copiar Enlace de Colección' }}
        </span>
      </button>

      <button
        @click="$emit('exportAsImage')"
        :disabled="isExporting"
        class="relative group overflow-hidden bg-linear-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 fortnite-slant cursor-pointer select-none disabled:opacity-50"
      >
        <span class="fortnite-slant-reverse flex items-center gap-2">
          <i class="pi" :class="isExporting ? 'pi-spin pi-spinner' : 'pi-image'"></i>
          {{ isExporting ? 'Generando Imagen...' : 'Exportar como Imagen' }}
        </span>
      </button>

      <button
        @click="$emit('openDiscordModal')"
        class="bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-6 rounded-xl border border-white/10 transition-all duration-300 flex items-center justify-center gap-2 fortnite-slant cursor-pointer select-none"
      >
        <span class="fortnite-slant-reverse flex items-center gap-2">
          <i class="pi pi-copy"></i> Copiar Embed para Discord
        </span>
      </button>
    </div>
  </div>
</template>
