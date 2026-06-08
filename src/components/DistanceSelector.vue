<script setup lang="ts">
import { ref, watch } from 'vue'
import { MapPin } from 'lucide-vue-next'
import { PRESET_DISTANCES } from '@/types'

const props = defineProps<{
  distance: number
  customDistance: string
  useCustomDistance: boolean
}>()

const emit = defineEmits<{
  'update:distance': [distance: number]
  'update:customDistance': [value: string]
}>()

const localCustom = ref(props.customDistance)

watch(() => props.customDistance, (val) => {
  localCustom.value = val
})

function selectPreset(dist: number) {
  emit('update:distance', dist)
  localCustom.value = ''
}

function onCustomInput(e: Event) {
  const target = e.target as HTMLInputElement
  localCustom.value = target.value
  emit('update:customDistance', target.value)
}
</script>

<template>
  <div class="space-y-4">
    <div class="flex items-center gap-2">
      <MapPin class="w-5 h-5 text-primary-500" />
      <label class="font-semibold text-gray-800">选择距离</label>
    </div>

    <div class="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      <button
        v-for="preset in PRESET_DISTANCES"
        :key="preset.name"
        class="flex-shrink-0 px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-200"
        :class="[
          !useCustomDistance && Math.abs(distance - preset.distance) < 0.001
            ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30 scale-105'
            : 'bg-white text-gray-600 hover:bg-primary-50 hover:text-primary-600 border border-gray-200'
        ]"
        @click="selectPreset(preset.distance)"
      >
        {{ preset.name }}
      </button>
    </div>

    <div class="flex items-center gap-3">
      <div class="flex-1 relative">
        <input
          type="number"
          step="0.01"
          min="0.01"
          max="1000"
          :value="localCustom"
          placeholder="或手动输入距离"
          class="input-field pr-12 text-lg"
          @input="onCustomInput"
        />
        <span class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">
          公里
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
