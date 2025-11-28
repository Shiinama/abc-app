import * as Speech from 'expo-speech'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { LayoutRectangle } from 'react-native'
import { Text, View } from 'react-native'

import { sleep } from '@/lib/utils'
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import type { TemplateGameProps } from './common'
import { styles } from './styles'

const LetterFlash = ({ char, color }: { char: string; color: string }) => {
  const opacity = useSharedValue(1)
  const animatedStyle = useAnimatedStyle(() => ({ opacity: opacity.value }))

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 300, easing: Easing.in(Easing.quad) })
  }, [opacity])

  return (
    <Animated.View pointerEvents="none" style={[styles.slotActiveOverlay, animatedStyle]}>
      <Text style={[styles.slotGhostText, { color }]}>{char}</Text>
    </Animated.View>
  )
}

const LetterDropGame = ({ accent, contentPack, rounds }: TemplateGameProps) => {
  const [currentIndex, setCurrentState] = useState(0)
  const [spokenCount, setSpokenCount] = useState(0)

  const word = useMemo(() => {
    return contentPack[currentIndex]
  }, [contentPack, currentIndex])
  const letters = useMemo(() => word.split(''), [word])

  const targetRowOffset = useRef({ x: 0, y: 0 })
  const slotLayouts = useRef<(LayoutRectangle | null)[]>([])

  useEffect(() => {
    let cancelled = false

    const speakLetter = (letter: string) =>
      new Promise<void>(resolve => {
        Speech.speak(letter, {
          voice: 'com.apple.voice.compact.en-US.Samantha',
          onDone: resolve,
          onStopped: resolve,
        })
      })

    const sequence = async () => {
      if (!letters.length) return
      setSpokenCount(0)
      for (let idx = 0; idx < letters.length; idx++) {
        setSpokenCount(idx + 1)
        await speakLetter(letters[idx])
        if (cancelled) break
        await sleep(160)
      }
    }

    sequence()
    return () => {
      cancelled = true
      Speech.stop()
    }
  }, [letters])

  return (
    <View style={[styles.gameSurface, { paddingBottom: 18 }]}>
      <View
        style={styles.targetRow}
        onLayout={event => {
          targetRowOffset.current = {
            x: event.nativeEvent.layout.x,
            y: event.nativeEvent.layout.y,
          }
        }}
      >
        {letters.map((char, idx) => {
          return (
            <View
              key={char + idx}
              style={styles.targetSlot}
              onLayout={event => {
                slotLayouts.current[idx] = event.nativeEvent.layout
              }}
            >
              <Text style={[styles.slotGhostText]}>{char}</Text>
              {idx < spokenCount && <LetterFlash key={`${char}-${idx}`} char={char} color={accent} />}
            </View>
          )
        })}
      </View>
    </View>
  )
}

export default LetterDropGame
