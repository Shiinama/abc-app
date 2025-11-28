import { useEffect } from 'react'
import { Text } from 'react-native'
import { Gesture, GestureDetector } from 'react-native-gesture-handler'
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated'

import { styles } from './styles'

export type ReleasePayload = { idx: number; x: number; y: number }

type PiecePosition = { x: number; y: number; tilt: number }

type DraggablePieceProps = {
  idx: number
  spokenDone: boolean
  letters: string[]
  letterColors: string[]
  accent: string
  slotOwner: (number | null)[]
  position: PiecePosition
  handleRelease: (payload: ReleasePayload) => void
}

const DraggablePiece = ({
  idx,
  spokenDone,
  letters,
  letterColors,
  accent,
  slotOwner,
  position,
  handleRelease,
}: DraggablePieceProps) => {
  const startX = useSharedValue(0)
  const startY = useSharedValue(0)
  const x = useSharedValue(position.x)
  const y = useSharedValue(position.y)
  const tilt = useSharedValue(position.tilt)

  // Keep the piece synced to the position its parent sets (e.g. snapping to a slot).
  useEffect(() => {
    x.value = withSpring(position.x, { damping: 14, stiffness: 180 })
    y.value = withSpring(position.y, { damping: 14, stiffness: 180 })
    tilt.value = withSpring(position.tilt, { damping: 12, stiffness: 140 })
  }, [position.tilt, position.x, position.y, tilt, x, y])

  const gesture = Gesture.Pan()
    .onBegin(() => {
      if (!spokenDone) return
      startX.value = x.value
      startY.value = y.value
    })
    .onUpdate(event => {
      if (!spokenDone) return
      const nextX = startX.value + event.translationX
      const nextY = startY.value + event.translationY
      x.value = nextX
      y.value = nextY
    })
    .onEnd(event => {
      if (!spokenDone) return
      handleRelease({
        idx,
        x: x.value,
        y: y.value,
      })
    })

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: x.value },
        { translateY: y.value },
        { rotate: `${tilt.value}deg` },
      ],
    }
  })

  if (slotOwner.includes(idx)) return null
  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={[styles.draggable, { zIndex: 2 + idx }, animatedStyle]}>
        <Text style={[styles.draggableText, { color: letterColors[idx] ?? accent }]}>{letters[idx] ?? ''}</Text>
      </Animated.View>
    </GestureDetector>
  )
}

export default DraggablePiece
