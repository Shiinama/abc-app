import * as Speech from 'expo-speech'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Text, View, type LayoutRectangle } from 'react-native'

import { sleep } from '@/lib/utils'
import { Gesture, GestureDetector } from 'react-native-gesture-handler'
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import type { TemplateGameProps } from './common'
import { styles } from './styles'

const SLOT_FONT_SIZE = 80
const MIN_LETTER_GAP = 20
const SNAP_DISTANCE = 18

type ScatterTarget = { x: number; y: number; angle: number }

// 根据字母数量生成均匀扇区方向（角度制更直观），仅返回角度（度数）
const buildDirections = (count: number, gapDeg: number) => {
  const stepDeg = count ? 360 / count : 0
  const usableDeg = Math.max(0, stepDeg - gapDeg)
  return Array.from({ length: count }, (_, i) => {
    const start = i * stepDeg + gapDeg / 2
    return start + usableDeg / 2
  })
}

// 生成不会越界且保持间距的散落目标：直接按宽高等分扇区
const buildScatterTargets = (count: number, width: number, height: number) => {
  const gapDeg = Math.min(30, MIN_LETTER_GAP) // 每个扇区之间保留的空白角度
  const directions = buildDirections(count, gapDeg) // 按字母数量等分 360°，带空白
  const margin = MIN_LETTER_GAP + SLOT_FONT_SIZE / 2 // 边距，防止越界
  const radiusX = Math.max(0, width / 2 - margin) // 横向可用半径
  const radiusY = Math.max(0, height / 2 - margin) // 纵向可用半径

  const clampToBounds = (candidate: { x: number; y: number }) => ({
    x: Math.max(-radiusX, Math.min(radiusX, candidate.x)), // 限制 x
    y: Math.max(-radiusY, Math.min(radiusY, candidate.y)), // 限制 y
  })

  const targets: ScatterTarget[] = [] // 承载所有目标点
  for (let idx = 0; idx < count; idx++) {
    const angleDeg = directions[idx % directions.length] // 当前扇区角度（度）
    const angleRad = (angleDeg * Math.PI) / 180 // 弧度
    // 针对当前象限计算可用半径（避免用统一半径导致超界或缩得过小）
    const cos = Math.cos(angleRad)
    const sin = Math.sin(angleRad)
    const radiusForAngle = Math.min(
      radiusX === 0 || cos === 0 ? Number.POSITIVE_INFINITY : Math.abs(radiusX / cos),
      radiusY === 0 || sin === 0 ? Number.POSITIVE_INFINITY : Math.abs(radiusY / sin)
    )

    const radiusJitter = 0.5 + Math.random() * 0.5 // 50的随机半径
    const tiltDeg = (Math.random() - 0.5) * 15 // -6~6 度的随机倾斜

    const candidate = clampToBounds({
      x: cos * radiusForAngle * radiusJitter, // 计算 x
      y: sin * radiusForAngle * radiusJitter, // 计算 y
    })

    targets.push({
      ...candidate, // 坐标
      angle: tiltDeg, // 轻微随机旋转
    })
  }
  return targets // 返回目标点集合
}

const LetterFlash = ({
  char,
  color,
  scatter,
  target,
}: {
  char: string
  color: string
  scatter: boolean
  target: ScatterTarget
}) => {
  const tx = useSharedValue(0)
  const ty = useSharedValue(0)
  const rotate = useSharedValue(0)
  const startX = useSharedValue(0)
  const startY = useSharedValue(0)
  const locked = useSharedValue(false)

  useEffect(() => {
    if (scatter) {
      tx.value = withTiming(target.x, { duration: 700, easing: Easing.out(Easing.cubic) })
      ty.value = withTiming(target.y, { duration: 700, easing: Easing.out(Easing.cubic) })
      rotate.value = withTiming(target.angle, { duration: 600, easing: Easing.out(Easing.cubic) })
    } else {
      tx.value = 0
      ty.value = 0
      rotate.value = 0
    }
  }, [scatter, target.angle, target.x, target.y, rotate, tx, ty])

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: tx.value }, { translateY: ty.value }, { rotate: `${rotate.value}deg` }],
  }))

  const pan = Gesture.Pan()
    .onStart(() => {
      if (locked.value) return
      startX.value = tx.value
      startY.value = ty.value
    })
    .onUpdate(event => {
      if (locked.value) return
      tx.value = startX.value + event.translationX
      ty.value = startY.value + event.translationY
    })
    .onEnd(() => {
      if (locked.value) return
      const distanceFromOrigin = Math.hypot(tx.value, ty.value)
      if (distanceFromOrigin < SNAP_DISTANCE) {
        locked.value = true
        tx.value = withTiming(0, { duration: 220, easing: Easing.out(Easing.quad) })
        ty.value = withTiming(0, { duration: 220, easing: Easing.out(Easing.quad) })
        rotate.value = withTiming(0, { duration: 240, easing: Easing.out(Easing.quad) })
      }
    })

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[styles.slotActiveOverlay, animatedStyle]}>
        <Text style={[styles.slotGhostText, { color }]}>{char}</Text>
      </Animated.View>
    </GestureDetector>
  )
}

const LetterDropGame = ({ accent, contentPack, rounds }: TemplateGameProps) => {
  const [currentIndex, setCurrentState] = useState(0)
  const [spokenCount, setSpokenCount] = useState(0)
  const [scatter, setScatter] = useState(false)
  const [scatterTargets, setScatterTargets] = useState<ScatterTarget[]>([])

  const word = useMemo(() => {
    return contentPack[currentIndex]
  }, [contentPack, currentIndex])
  const letters = useMemo(() => word.split(''), [word])

  const targetRowOffset = useRef({ width: 0, height: 0 })
  const slotLayouts = useRef<Record<number, LayoutRectangle>>({})

  const computeScatterTranslations = useCallback((targets: ScatterTarget[]) => {
    const { width, height } = targetRowOffset.current
    if (!width || !height) {
      return targets.map(target => ({ ...target, x: 0, y: 0 }))
    }
    const containerCenter = {
      x: width / 2,
      y: height / 2,
    }

    return targets.map((target, idx) => {
      const layout = slotLayouts.current[idx]
      if (!layout) return { ...target, x: 0, y: 0 }
      const slotCenter = {
        x: layout.x + layout.width / 2,
        y: layout.y + layout.height / 2,
      }

      return {
        angle: target.angle,
        x: containerCenter.x + target.x - slotCenter.x,
        y: containerCenter.y + target.y - slotCenter.y,
      }
    })
  }, [])

  useEffect(() => {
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
      setScatter(false)
      for (let idx = 0; idx < letters.length; idx++) {
        setSpokenCount(idx + 1)
        await speakLetter(letters[idx])
        await sleep(160)
      }
      const rawTargets = buildScatterTargets(
        letters.length,
        targetRowOffset.current.width,
        targetRowOffset.current.height
      )
      setScatterTargets(computeScatterTranslations(rawTargets))
      setScatter(true)
    }

    sequence()
    return () => {
      Speech.stop()
    }
  }, [])

  return (
    <View style={[styles.gameSurface]}>
      <View
        style={styles.targetRow}
        onLayout={event => {
          targetRowOffset.current = {
            height: event.nativeEvent.layout.height,
            width: event.nativeEvent.layout.width,
          }
        }}
      >
        {letters.map((char, idx) => {
          return (
            <View
              key={char + idx}
              style={styles.targetSlot}
              onLayout={slotEvent => {
                slotLayouts.current[idx] = slotEvent.nativeEvent.layout
              }}
            >
              <Text style={[styles.slotGhostText]}>{char}</Text>
              {idx < spokenCount && (
                <LetterFlash
                  key={`${char}-${idx}`}
                  char={char}
                  color={accent}
                  scatter={scatter}
                  target={scatterTargets[idx] || { x: 0, y: 0, angle: 0 }}
                />
              )}
            </View>
          )
        })}
      </View>
    </View>
  )
}

export default LetterDropGame
