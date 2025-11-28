import * as Speech from 'expo-speech'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { LayoutRectangle } from 'react-native'
import { Text, View } from 'react-native'

import { sleep } from '@/lib/utils'
import type { TemplateGameProps } from './common'
import { styles } from './styles'

const LetterDropGame = ({ accent, contentPack, rounds }: TemplateGameProps) => {
  const [currentIndex, setCurrentState] = useState(0)

  const word = useMemo(() => {
    return contentPack[currentIndex]
  }, [contentPack, currentIndex])
  const letters = useMemo(() => word.split(''), [word])

  const targetRowOffset = useRef({ x: 0, y: 0 })
  const slotLayouts = useRef<(LayoutRectangle | null)[]>([])

  useEffect(() => {
    const sequence = async () => {
      if (!letters.length) return
      for (const letter of letters) {
        await Speech.speak(letter, {
          voice: 'com.apple.voice.compact.en-US.Samantha',
        })
        await sleep(700)
      }
    }

    sequence()
    return () => {
      Speech.stop()
    }
  }, [])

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
            </View>
          )
        })}
      </View>
    </View>
  )
}

export default LetterDropGame
