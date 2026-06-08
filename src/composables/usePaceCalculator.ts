import { ref, computed } from 'vue'
import type { CalculationMode, TimeInput, PaceInput, PaceResult, FinishTimeResult } from '@/types'
import {
  timeToTotalSeconds,
  paceToTotalSeconds,
  formatPace,
  formatFinishTime,
  validatePaceInput,
  validateTimeInput,
  validateDistance,
} from '@/utils/format'

export function usePaceCalculator() {
  const mode = ref<CalculationMode>('pace')
  const distance = ref<number>(5)
  const customDistance = ref<string>('')
  const useCustomDistance = ref<boolean>(false)

  const timeInput = ref<TimeInput>({
    hours: 0,
    minutes: 28,
    seconds: 0,
  })

  const paceInput = ref<PaceInput>({
    minutes: 5,
    seconds: 30,
  })

  const paceResult = ref<PaceResult | null>(null)
  const finishTimeResult = ref<FinishTimeResult | null>(null)
  const errorMessage = ref<string>('')

  const effectiveDistance = computed(() => {
    if (useCustomDistance.value) {
      const parsed = parseFloat(customDistance.value)
      return isNaN(parsed) ? 0 : parsed
    }
    return distance.value
  })

  const canCalculate = computed(() => {
    if (!validateDistance(effectiveDistance.value)) {
      return false
    }
    if (mode.value === 'pace') {
      return validateTimeInput(timeInput.value)
    } else {
      return validatePaceInput(paceInput.value)
    }
  })

  function setMode(newMode: CalculationMode) {
    mode.value = newMode
    paceResult.value = null
    finishTimeResult.value = null
    errorMessage.value = ''
  }

  function setDistance(newDistance: number) {
    distance.value = newDistance
    useCustomDistance.value = false
    paceResult.value = null
    finishTimeResult.value = null
    errorMessage.value = ''
  }

  function setCustomDistance(value: string) {
    customDistance.value = value
    useCustomDistance.value = true
    paceResult.value = null
    finishTimeResult.value = null
    errorMessage.value = ''
  }

  function calculatePace(): void {
    if (!validateDistance(effectiveDistance.value)) {
      errorMessage.value = '请输入有效的距离（0-1000公里）'
      return
    }
    if (!validateTimeInput(timeInput.value)) {
      errorMessage.value = '请输入有效的用时'
      return
    }

    errorMessage.value = ''
    const totalSeconds = timeToTotalSeconds(timeInput.value)
    const secondsPerKm = totalSeconds / effectiveDistance.value
    paceResult.value = formatPace(secondsPerKm)
  }

  function calculateFinishTime(): void {
    if (!validateDistance(effectiveDistance.value)) {
      errorMessage.value = '请输入有效的距离（0-1000公里）'
      return
    }
    if (!validatePaceInput(paceInput.value)) {
      errorMessage.value = '请输入有效的配速'
      return
    }

    errorMessage.value = ''
    const paceSeconds = paceToTotalSeconds(paceInput.value)
    const totalSeconds = paceSeconds * effectiveDistance.value
    finishTimeResult.value = formatFinishTime(totalSeconds)
  }

  function calculate(): void {
    if (mode.value === 'pace') {
      calculatePace()
    } else {
      calculateFinishTime()
    }
  }

  function reset(): void {
    mode.value = 'pace'
    distance.value = 5
    customDistance.value = ''
    useCustomDistance.value = false
    timeInput.value = { hours: 0, minutes: 28, seconds: 0 }
    paceInput.value = { minutes: 5, seconds: 30 }
    paceResult.value = null
    finishTimeResult.value = null
    errorMessage.value = ''
  }

  function copyResult(): boolean {
    let text = ''
    if (mode.value === 'pace' && paceResult.value) {
      text = paceResult.value.formatted
    } else if (mode.value === 'finishTime' && finishTimeResult.value) {
      text = finishTimeResult.value.formatted
    }

    if (text && navigator.clipboard) {
      navigator.clipboard.writeText(text)
      return true
    }
    return false
  }

  return {
    mode,
    distance,
    customDistance,
    useCustomDistance,
    timeInput,
    paceInput,
    paceResult,
    finishTimeResult,
    errorMessage,
    effectiveDistance,
    canCalculate,
    setMode,
    setDistance,
    setCustomDistance,
    calculate,
    reset,
    copyResult,
  }
}
