<script setup lang="ts">
import { ref } from 'vue'
import { Copy, Check, Trophy, Zap, Eye, EyeOff, Flag } from 'lucide-vue-next'
import type { PaceResult, FinishTimeResult, RaceComparisonResult, RaceComparisonItem } from '@/types'

const props = defineProps<{
  mode: 'pace' | 'finishTime'
  paceResult: PaceResult | null
  finishTimeResult: FinishTimeResult | null
  distance: number
  comparisonMode: boolean
  comparisonItems: RaceComparisonItem[]
  comparisonResults: RaceComparisonResult[]
}>()

const emit = defineEmits<{
  copy: []
  'toggle-comparison-mode': []
  'toggle-comparison-item': [index: number]
}>()

const copied = ref(false)

function handleCopy() {
  emit('copy')
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 2000)
}

function handleCopyComparison() {
  if (!props.comparisonResults.length || !navigator.clipboard) return
  const lines = props.comparisonResults.map(r =>
    `${r.name}: ${r.finishTime.formatted} / ${r.pace.formatted}`
  )
  navigator.clipboard.writeText(lines.join('\n'))
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 2000)
}
</script>

<template>
  <div
    v-if="(mode === 'pace' && paceResult) || (mode === 'finishTime' && finishTimeResult)"
    class="animate-fade-in-up"
  >
    <div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-500 via-primary-500 to-secondary-600 p-8 text-white">
      <div class="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
      <div class="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>

      <div class="relative z-10">
        <div class="flex items-center gap-2 mb-4">
          <component :is="mode === 'pace' ? Zap : Trophy" class="w-6 h-6" />
          <span class="font-semibold text-white/90">
            {{ mode === 'pace' ? '配速结果' : '预计完赛时间' }}
          </span>
          <span class="ml-auto text-sm text-white/70">
            {{ distance.toFixed(distance % 1 === 0 ? 0 : 2) }} 公里
          </span>
        </div>

        <div class="text-center py-4">
          <div class="font-mono font-bold text-5xl md:text-6xl tracking-tight">
            <template v-if="mode === 'pace' && paceResult">
              {{ paceResult.minutes }}'<span class="text-4xl">{{ paceResult.seconds.toString().padStart(2, '0') }}"</span>
            </template>
            <template v-else-if="mode === 'finishTime' && finishTimeResult">
              {{ finishTimeResult.formatted }}
            </template>
          </div>
          <p class="mt-3 text-lg text-white/80 font-medium">
            {{ mode === 'pace' ? '每公里' : '总用时' }}
          </p>
        </div>

        <div class="flex gap-3 mt-4">
          <button
            class="flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-200 font-semibold"
            @click="handleCopy"
          >
            <Check v-if="copied" class="w-5 h-5" />
            <Copy v-else class="w-5 h-5" />
            <span>{{ copied ? '已复制' : '复制结果' }}</span>
          </button>
          <button
            class="flex items-center justify-center gap-2 py-3 px-4 rounded-xl transition-all duration-200 font-semibold"
            :class="comparisonMode ? 'bg-white/30' : 'bg-white/20 backdrop-blur-sm hover:bg-white/30'"
            @click="emit('toggle-comparison-mode')"
          >
            <component :is="comparisonMode ? EyeOff : Eye" class="w-5 h-5" />
            <span class="text-sm">{{ comparisonMode ? '关闭对照' : '赛事对照' }}</span>
          </button>
        </div>
      </div>
    </div>

    <div
      v-if="mode === 'finishTime' && finishTimeResult && !comparisonMode"
      class="mt-4 grid grid-cols-3 gap-3"
    >
      <div class="bg-white rounded-2xl p-4 text-center">
        <p class="text-2xl font-mono font-bold text-primary-600">
          {{ finishTimeResult.hours }}
        </p>
        <p class="text-xs text-gray-500 mt-1">小时</p>
      </div>
      <div class="bg-white rounded-2xl p-4 text-center">
        <p class="text-2xl font-mono font-bold text-primary-600">
          {{ finishTimeResult.minutes }}
        </p>
        <p class="text-xs text-gray-500 mt-1">分钟</p>
      </div>
      <div class="bg-white rounded-2xl p-4 text-center">
        <p class="text-2xl font-mono font-bold text-primary-600">
          {{ finishTimeResult.seconds }}
        </p>
        <p class="text-xs text-gray-500 mt-1">秒</p>
      </div>
    </div>

    <div v-if="comparisonMode && comparisonResults.length > 0" class="mt-4 space-y-3">
      <div class="flex items-center justify-between mb-2">
        <div class="flex items-center gap-2">
          <Flag class="w-4 h-4 text-primary-500" />
          <span class="font-semibold text-gray-800 text-sm">多目标赛事对照</span>
        </div>
        <button
          class="flex items-center gap-1 text-xs text-gray-400 hover:text-primary-500 transition-colors"
          @click="handleCopyComparison"
        >
          <Copy class="w-3.5 h-3.5" />
          复制全部
        </button>
      </div>

      <div class="space-y-2">
        <div
          v-for="result in comparisonResults"
          :key="result.name"
          class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
        >
          <div class="flex items-center justify-between mb-3">
            <div class="flex items-center gap-2">
              <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary-50 text-primary-600 font-bold text-xs">
                {{ result.name.charAt(0) }}
              </span>
              <div>
                <p class="font-semibold text-gray-800 text-sm">{{ result.name }}</p>
                <p class="text-xs text-gray-400">{{ result.distance.toFixed(result.distance % 1 === 0 ? 0 : 2) }} 公里</p>
              </div>
            </div>
            <button
              v-for="(item, idx) in comparisonItems"
              :key="idx"
              v-show="item.name === result.name && !item.enabled"
              class="text-xs text-gray-400 hover:text-red-400 transition-colors"
              @click="emit('toggle-comparison-item', idx)"
            >
            </button>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div class="bg-gray-50 rounded-xl p-3 text-center">
              <p class="font-mono font-bold text-lg text-primary-600">
                {{ result.finishTime.formatted }}
              </p>
              <p class="text-xs text-gray-500 mt-0.5">预计完赛时间</p>
            </div>
            <div class="bg-gray-50 rounded-xl p-3 text-center">
              <p class="font-mono font-bold text-lg text-secondary-600">
                {{ result.pace.minutes }}'{{ result.pace.seconds.toString().padStart(2, '0') }}"
              </p>
              <p class="text-xs text-gray-500 mt-0.5">平均配速/公里</p>
            </div>
          </div>
        </div>
      </div>

      <div class="flex flex-wrap gap-2 pt-2">
        <button
          v-for="(item, idx) in comparisonItems"
          :key="item.name"
          class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200"
          :class="item.enabled
            ? 'bg-primary-50 text-primary-600 border border-primary-200 hover:bg-primary-100'
            : 'bg-gray-50 text-gray-400 border border-gray-200 hover:bg-gray-100 line-through'"
          @click="emit('toggle-comparison-item', idx)"
        >
          {{ item.name }}
        </button>
      </div>
    </div>
  </div>
</template>
