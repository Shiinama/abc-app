import { useEffect, useMemo, useState } from 'react'

import { Text, View } from 'react-native'
import { useSharedValue, withDelay, withRepeat, withSequence, withTiming } from 'react-native-reanimated'

import type { TemplateSchema } from '@/constants/templates'
import { styles } from './styles'
import { useGameProgressStore } from './useGameProgressStore'

export type TemplateGameProps = Pick<
  TemplateSchema,
  'accent' | 'background' | 'mascot' | 'sparkle' | 'contentPack' | 'tagline' | 'rounds'
>

export const useFloat = (distance = 10, delay = 0) => {
  const value = useSharedValue(0)
  useEffect(() => {
    value.value = withDelay(
      delay,
      withRepeat(
        withSequence(withTiming(-distance, { duration: 1200 }), withTiming(distance, { duration: 1200 })),
        -1,
        true
      )
    )
  }, [delay, distance, value])
  return value
}

export const usePulse = () => {
  const scale = useSharedValue(1)
  const opacity = useSharedValue(0.45)
  useEffect(() => {
    scale.value = withRepeat(
      withSequence(withTiming(1.06, { duration: 900 }), withTiming(1, { duration: 900 })),
      -1,
      true
    )
    opacity.value = withRepeat(
      withSequence(withTiming(1, { duration: 900 }), withTiming(0.45, { duration: 900 })),
      -1,
      true
    )
  }, [opacity, scale])
  return { scale, opacity }
}

const wordEmojiMap: Record<string, string> = {
  cat: '🐱',
  dog: '🐶',
  bird: '🐦',
  pig: '🐷',
  cow: '🐮',
  duck: '🦆',
  hen: '🐔',
  goat: '🐐',
  sun: '☀️',
  bus: '🚌',
}

export const pickEmoji = (word: string) => wordEmojiMap[word.toLowerCase()] ?? '✨'

export const useRounds = (totalRounds: number) => {
  const [round, setRound] = useState(1)
  const setProgress = useGameProgressStore(state => state.setProgress)
  const resetProgress = useGameProgressStore(state => state.reset)
  const progress = useMemo(() => {
    if (!totalRounds) return 0
    return Math.min(round, totalRounds) / totalRounds
  }, [round, totalRounds])

  const advanceRound = () => setRound(prev => prev + 1)
  const resetRounds = () => setRound(1)

  useEffect(() => {
    setProgress(round, totalRounds || 0)
  }, [round, setProgress, totalRounds])

  useEffect(() => () => resetProgress(), [resetProgress])

  return { round, totalRounds: totalRounds || 1, progress, advanceRound, resetRounds }
}

export const RoundProgress = ({ accent, current, total }: { accent: string; current: number; total: number }) => {
  const percentage = total ? Math.min(current, total) / total : 0
  return (
    <View style={styles.progressShell}>
      <View style={styles.progressTrack}>
        <View
          style={[styles.progressFillThin, { width: `${Math.round(percentage * 100)}%`, backgroundColor: accent }]}
        />
      </View>
      <Text style={[styles.progressHint, { color: accent }]}>
        {current}/{total}
      </Text>
    </View>
  )
}
