<script setup lang="ts">
defineProps<{
  show: boolean
  markdown: string
  copied: boolean
}>()

defineEmits<{
  close: []
  copy: []
}>()
</script>

<template>
  <Teleport to="body">
    <div
      v-if="show"
      class="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      @click.self="$emit('close')"
    >
      <div
        class="bg-slate-900 border border-indigo-500/40 rounded-2xl max-w-xl w-full p-6 relative overflow-hidden"
      >
        <div class="absolute inset-0 bg-linear-to-b from-indigo-500/5 to-transparent pointer-events-none"></div>

        <div class="flex items-center justify-between mb-4 relative z-10">
          <h3 class="text-xl font-black text-white uppercase tracking-wider flex items-center gap-2">
            <i class="pi pi-discord text-[#5865F2]"></i> Embed Formateado para Discord
          </h3>
          <button
            @click="$emit('close')"
            class="text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <i class="pi pi-times"></i>
          </button>
        </div>

        <p class="text-slate-300 text-sm mb-4 leading-relaxed relative z-10">
          Copia este texto con formato enriquecido de Discord y pégalo directamente en el canal de
          tradeo de tu comunidad. Tus amigos verán tu progreso al instante en un formato impecable:
        </p>

        <div
          class="bg-black/80 rounded-xl p-4 font-mono text-xs text-indigo-300 border border-white/10 mb-4 select-all overflow-x-auto whitespace-pre-wrap max-h-60 relative z-10"
        >{{ markdown }}</div>

        <div class="flex justify-end gap-3 relative z-10">
          <button
            @click="$emit('close')"
            class="px-5 py-2.5 rounded-xl text-sm text-slate-400 hover:text-white font-bold uppercase transition-colors cursor-pointer"
          >
            Cancelar
          </button>
          <button
            @click="$emit('copy')"
            class="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2.5 px-6 rounded-xl text-sm transition-all flex items-center gap-2 cursor-pointer"
          >
            <i class="pi" :class="copied ? 'pi-check' : 'pi-copy'"></i>
            {{ copied ? '¡Copiado!' : 'Copiar Texto' }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
