export type CalculationMode = 'pace' | 'finishTime'

export interface PresetDistance {
  name: string
  distance: number
}

export interface TimeInput {
  hours: number
  minutes: number
  seconds: number
}

export interface PaceInput {
  minutes: number
  seconds: number
}

export interface PaceResult {
  minutes: number
  seconds: number
  formatted: string
  totalSeconds: number
}

export interface FinishTimeResult {
  hours: number
  minutes: number
  seconds: number
  formatted: string
  totalSeconds: number
}

export interface RaceComparisonItem {
  name: string
  distance: number
  enabled: boolean
}

export interface RaceComparisonResult {
  name: string
  distance: number
  enabled: boolean
  pace: PaceResult
  finishTime: FinishTimeResult
}

export const RACE_COMPARISON_ITEMS: RaceComparisonItem[] = [
  { name: '5公里', distance: 5, enabled: true },
  { name: '10公里', distance: 10, enabled: true },
  { name: '半马', distance: 21.0975, enabled: true },
  { name: '全马', distance: 42.195, enabled: true },
]

export const PRESET_DISTANCES: PresetDistance[] = [
  { name: '5公里', distance: 5 },
  { name: '10公里', distance: 10 },
  { name: '半马', distance: 21.0975 },
  { name: '全马', distance: 42.195 },
]
