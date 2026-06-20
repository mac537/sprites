<script setup lang="ts">
defineProps<{
  modelValue: string
}>()

defineEmits<{
  'update:modelValue': [value: string]
  processLink: []
  loadDemo: []
}>()
</script>

<template>
  <div
    class="bg-linear-to-br from-[#12131a] to-[#1a1c29] border-2 border-indigo-500/20 p-6 rounded-2xl flex flex-col justify-between relative"
  >
    <span
      class="absolute -top-3 left-6 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded"
    >
      ¡Nueva Función!
    </span>

    <div>
      <h2
        class="text-xl font-black text-white uppercase tracking-wider flex items-center gap-2 mb-2 mt-1"
      >
        <i class="pi pi-arrows-alt text-teal-400 rotate-45"></i> Terminal de Trading
      </h2>
      <p class="text-slate-300 text-sm mb-4 leading-relaxed">
        Pega el enlace o código que te envió tu amigo para comprobar qué espíritus podéis
        intercambiar mutuamente.
      </p>
    </div>

    <div class="space-y-3">
      <div class="relative">
        <input
          :value="modelValue"
          @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
          type="text"
          placeholder="Pega el enlace de tu amigo aquí..."
          class="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
        />
      </div>
      <div class="flex gap-2">
        <button
          @click="$emit('processLink')"
          class="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
        >
          <i class="pi pi-search"></i> Calcular Match de Tradeo
        </button>
        <button
          @click="$emit('loadDemo')"
          class="bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 rounded-xl border border-white/5 transition-all text-xs flex items-center justify-center cursor-pointer"
          title="Probar con datos de muestra"
        >
          Demo
        </button>
      </div>
    </div>
  </div>
</template>
