<script setup lang="ts">
import type { ToastState } from '@/types/sprite'

defineProps<{
  toast: ToastState
}>()
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-all duration-300"
      enter-from-class="opacity-0 translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-4"
    >
      <div
        v-if="toast.show"
        class="fixed bottom-6 right-6 z-50 bg-slate-900 border-2 border-indigo-500 px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 max-w-sm"
      >
        <div
          class="w-8 h-8 rounded-full bg-indigo-600/20 border border-indigo-500 flex items-center justify-center shrink-0"
        >
          <i class="pi text-indigo-400" :class="toast.icon"></i>
        </div>
        <div>
          <h4 class="text-sm font-bold text-white">{{ toast.title }}</h4>
          <p class="text-xs text-slate-400">{{ toast.msg }}</p>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
