<script setup lang="ts">
import Select from 'primevue/select'
import IftaLabel from 'primevue/IftaLabel'
import InputText from 'primevue/inputtext'
import SelectButton from 'primevue/selectbutton'
import type { SpriteFilters, SpriteVariant } from '@/types/sprite'

const selectPt = {
  root: { class: 'w-full bg-black/40 border border-white/10 rounded-xl text-sm text-white' },
  label: { class: 'text-sm text-white' },
  dropdown: { class: 'text-slate-300' },
  overlay: { class: 'bg-slate-900 border border-white/10 rounded-xl' },
  option: { class: 'text-sm text-slate-100' },
}

const variantOptions: Array<{ label: string; value: 'All' | SpriteVariant }> = [
  { label: 'Todas las Variantes', value: 'All' },
  { label: 'Normal', value: 'Normal' },
  { label: 'Gold', value: 'Gold' },
  { label: 'Gummy', value: 'Gummy' },
  { label: 'Galaxy', value: 'Galaxy' },
]

const ownedStatusOptions: Array<{ label: string; value: SpriteFilters['ownedStatus'] }> = [
  { label: 'Mostrar Todos los Espiritus', value: 'All' },
  { label: 'Tengo en mi Inventario', value: 'Owned' },
  { label: 'Me faltan (No extraidos)', value: 'NotOwned' },
  // { label: 'En mi Lista de Deseos (Wishlist)', value: 'Wishlist' },
]

const sortByOptions: Array<{ label: string; value: SpriteFilters['sortBy'] }> = [
  { label: 'Rareza: Mayor a Menor', value: 'rarity-desc' },
  { label: 'Rareza: Menor a Mayor', value: 'rarity-asc' },
  // { label: 'Nombre: A - Z', value: 'name-asc' },
]

const rarityOptions: Array<{ label: string; value: SpriteFilters['rarity'] }> = [
  { label: 'All', value: 'All' },
  { label: 'Rare', value: 'Rare' },
  { label: 'Epic', value: 'Epic' },
  { label: 'Legendary', value: 'Legendary' },
  { label: 'Mythic', value: 'Mythic' },
  { label: 'Special', value: 'Special' },
]

defineProps<{
  modelValue: SpriteFilters
}>()

defineEmits<{
  'update:modelValue': [value: SpriteFilters]
}>()
</script>

<template>
  <section class="bg-slate-900/80 backdrop-blur-md border border-white/5 rounded-2xl p-6 mb-8">
    <div class="flex flex-col lg:flex-row gap-4 items-center justify-between">
      <!-- Búsqueda por texto -->
      <div class="relative w-full lg:max-w-sm">
        <span class="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <i class="pi pi-search text-slate-500"></i>
        </span>
        <InputText
          :value="modelValue.search"
          @input="$emit('update:modelValue', { ...modelValue, search: ($event.target as HTMLInputElement).value })"
          type="text"
          placeholder="Buscar por nombre, tipo o efecto..."
          class="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all text-sm"
        />
        <button
          v-if="modelValue.search"
          @click="$emit('update:modelValue', { ...modelValue, search: '' })"
          class="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-white cursor-pointer"
        >
          <i class="pi pi-times"></i>
        </button>
      </div>

      <!-- Botones rápidos de rareza -->
      <div class="w-full lg:w-auto">
        <SelectButton
          class="rarity-select w-full"
          :model-value="modelValue.rarity"
          :options="rarityOptions"
          option-label="label"
          option-value="value"
          @update:model-value="$emit('update:modelValue', { ...modelValue, rarity: $event as SpriteFilters['rarity'] })"
        />
      </div>
    </div>

    <!-- Filtros secundarios -->
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-4 pt-4 border-t border-white/5">
      <div>
        <!-- <label class="block text-xs font-black uppercase tracking-wider text-slate-400 mb-2">
          Variante de Espíritu
        </label> -->
        <IftaLabel class="w-full">
          <Select
            :model-value="modelValue.variant"
            :options="variantOptions"
            option-label="label"
            option-value="value"
            :pt="selectPt"
            @update:model-value="$emit('update:modelValue', { ...modelValue, variant: $event as 'All' | SpriteVariant })"
          />
          <label for="over_label">Variant</label>
        </IftaLabel>
      </div>

      <div>
        <!-- <label class="block text-xs font-black uppercase tracking-wider text-slate-400 mb-2">
          Filtro de Tu Inventario
        </label> -->
        <IftaLabel class="w-full">
          <Select
            :model-value="modelValue.ownedStatus"
            :options="ownedStatusOptions"
            option-label="label"
            option-value="value"
            :pt="selectPt"
            @update:model-value="$emit('update:modelValue', { ...modelValue, ownedStatus: $event as SpriteFilters['ownedStatus'] })"
          />
          <label for="over_label">Inventory</label>
        </IftaLabel>
      </div>

      <div>
        <!-- <label class="block text-xs font-black uppercase tracking-wider text-slate-400 mb-2">
          Ordenar por
        </label> -->
        <IftaLabel class="w-full">
          <Select
            :model-value="modelValue.sortBy"
            :options="sortByOptions"
            option-label="label"
            option-value="value"
            :pt="selectPt"
            @update:model-value="$emit('update:modelValue', { ...modelValue, sortBy: $event as SpriteFilters['sortBy'] })"
          />
          <label for="over_label">Order by</label>
        </IftaLabel>
      </div>
    </div>
  </section>
</template>

<style scoped>
:deep(.rarity-select.p-selectbutton) {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

:deep(.rarity-select .p-togglebutton) {
  border-radius: 0.5rem;
  text-transform: uppercase;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  transition: all 0.2s ease;
  border-width: 1px;
}

/* Todos */
:deep(.rarity-select .p-togglebutton:nth-child(1)[aria-pressed='false']) {
  background: rgb(15 23 42 / 0.5);
  border-color: transparent;
  color: rgb(148 163 184);
}

:deep(.rarity-select .p-togglebutton:nth-child(1)[aria-pressed='true']) {
  background: rgb(79 70 229 / 0.95);
  border-color: rgb(129 140 248);
  color: rgb(255 255 255);
}

/* Rare */
:deep(.rarity-select .p-togglebutton:nth-child(2)[aria-pressed='false']) {
  background: rgb(15 23 42 / 0.5);
  border-color: transparent;
  color: rgb(96 165 250 / 0.9);
}

:deep(.rarity-select .p-togglebutton:nth-child(2)[aria-pressed='true']) {
  background: rgb(37 99 235 / 0.95);
  border-color: rgb(96 165 250);
  color: rgb(255 255 255);
}

/* Epic */
:deep(.rarity-select .p-togglebutton:nth-child(3)[aria-pressed='false']) {
  background: rgb(15 23 42 / 0.5);
  border-color: transparent;
  color: rgb(192 132 252 / 0.9);
}

:deep(.rarity-select .p-togglebutton:nth-child(3)[aria-pressed='true']) {
  background: rgb(147 51 234 / 0.95);
  border-color: rgb(192 132 252);
  color: rgb(255 255 255);
}

/* Legendary */
:deep(.rarity-select .p-togglebutton:nth-child(4)[aria-pressed='false']) {
  background: rgb(15 23 42 / 0.5);
  border-color: transparent;
  color: rgb(251 146 60 / 0.9);
}

:deep(.rarity-select .p-togglebutton:nth-child(4)[aria-pressed='true']) {
  background: rgb(234 88 12 / 0.95);
  border-color: rgb(251 146 60);
  color: rgb(255 255 255);
}

/* Mythic */
:deep(.rarity-select .p-togglebutton:nth-child(5)[aria-pressed='false']) {
  background: rgb(15 23 42 / 0.5);
  border-color: transparent;
  color: rgb(250 204 21 / 0.9);
}

:deep(.rarity-select .p-togglebutton:nth-child(5)[aria-pressed='true']) {
  background: rgb(202 138 4 / 0.95);
  border-color: rgb(250 204 21);
  color: rgb(255 255 255);
}

/* Special */
:deep(.rarity-select .p-togglebutton:nth-child(6)[aria-pressed='false']) {
  background: rgb(15 23 42 / 0.5);
  border-color: transparent;
  color: rgb(232 121 249 / 0.9);
}

:deep(.rarity-select .p-togglebutton:nth-child(6)[aria-pressed='true']) {
  background: rgb(192 38 211 / 0.95);
  border-color: rgb(232 121 249);
  color: rgb(255 255 255);
}
</style>
