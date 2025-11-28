import type React from 'react'
import { useEffect, useMemo } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated'

import type { TemplateSchema } from '@/constants/templates'
import { palette } from '@/constants/theme'

type TemplatePreviewProps = Pick<TemplateSchema, 'accent' | 'background' | 'mascot' | 'sparkle' | 'contentPack'> & {
  tagline: string
}

const useFloat = (delay = 0) => {
  const value = useSharedValue(0)
  useEffect(() => {
    value.value = withRepeat(
      withSequence(
        withTiming(-6, { duration: 1400, easing: Easing.inOut(Easing.ease) }),
        withTiming(6, { duration: 1400, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    )
  }, [delay, value])
  return value
}

const usePulse = () => {
  const scale = useSharedValue(1)
  const opacity = useSharedValue(0.4)
  useEffect(() => {
    scale.value = withRepeat(
      withSequence(withTiming(1.06, { duration: 900 }), withTiming(1, { duration: 900 })),
      -1,
      true
    )
    opacity.value = withRepeat(
      withSequence(withTiming(0.9, { duration: 900 }), withTiming(0.4, { duration: 900 })),
      -1,
      true
    )
  }, [opacity, scale])
  return { scale, opacity }
}

const Bubble = ({ color, size, delay = 0 }: { color: string; size: number; delay?: number }) => {
  const floatY = useFloat(delay)
  const floatStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: floatY.value }],
    opacity: 0.4,
  }))
  return (
    <Animated.View
      style={[
        styles.bubble,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color,
        },
        floatStyle,
      ].flat()}
    />
  )
}

const BaseCard = ({
  accent,
  background,
  mascot,
  sparkle,
  children,
}: {
  accent: string
  background: string
  mascot: string
  sparkle: string
  children: React.ReactNode
}) => {
  const pulse = usePulse()
  const glowStyle = useAnimatedStyle(() => ({
    opacity: pulse.opacity.value,
    transform: [{ scale: pulse.scale.value }],
  }))
  return (
    <View style={[styles.card, { backgroundColor: background }]}>
      <Animated.View style={[styles.glow, { borderColor: accent }, glowStyle]} />
      <Text style={styles.mascot}>{mascot}</Text>
      <Text style={[styles.sparkle, { color: accent }]}>{sparkle}</Text>
      {children}
    </View>
  )
}

const WordMagicPreview = (props: TemplatePreviewProps) => {
  const { accent, background, mascot, sparkle, contentPack, tagline } = props
  const float1 = useFloat()
  const float2 = useFloat(300)
  const floatBtn = useAnimatedStyle(() => ({ transform: [{ translateY: float1.value }] }))
  const chipFloat = useAnimatedStyle(() => ({ transform: [{ translateY: float2.value }] }))
  return (
    <BaseCard accent={accent} background={background} mascot={mascot} sparkle={sparkle}>
      <View style={styles.rowBetween}>
        <View>
          <Text style={styles.title}>Word Magic</Text>
          <Text style={styles.subtitle}>{tagline}</Text>
        </View>
        <Animated.View style={[styles.roundBtn, { backgroundColor: accent }, floatBtn]}>
          <Text style={styles.roundBtnText}>Say</Text>
        </Animated.View>
      </View>
      <View style={styles.chipsRow}>
        {contentPack.map(word => (
          <Animated.View key={word} style={[styles.wordChip, chipFloat, { backgroundColor: 'rgba(255,255,255,0.08)' }]}>
            <Text style={[styles.wordChipText, { color: accent }]}>{word}</Text>
          </Animated.View>
        ))}
      </View>
      <View style={styles.character}>
        <Bubble color={accent} size={90} />
        <Text style={styles.characterText}>👶 点图跟读</Text>
      </View>
    </BaseCard>
  )
}

const SoundChasePreview = (props: TemplatePreviewProps) => {
  const { accent, background, mascot, sparkle, contentPack, tagline } = props
  const { scale, opacity } = usePulse()
  const speakerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }))
  return (
    <BaseCard accent={accent} background={background} mascot={mascot} sparkle={sparkle}>
      <Text style={styles.title}>Sound Chase</Text>
      <Text style={styles.subtitle}>{tagline}</Text>
      <Animated.View style={[styles.speaker, { borderColor: accent }, speakerStyle]}>
        <Text style={[styles.roundBtnText, { color: accent }]}>🔊</Text>
      </Animated.View>
      <View style={styles.cardRow}>
        {contentPack.map(word => (
          <View key={word} style={[styles.picCard, { borderColor: accent }]}>
            <Text style={styles.picEmoji}>🎴</Text>
            <Text style={styles.picLabel}>{word}</Text>
          </View>
        ))}
      </View>
    </BaseCard>
  )
}

const PicturePickPreview = (props: TemplatePreviewProps) => {
  const { accent, background, mascot, sparkle, contentPack, tagline } = props
  const float = useFloat()
  const gridFloat = useAnimatedStyle(() => ({ transform: [{ translateY: float.value }] }))
  return (
    <BaseCard accent={accent} background={background} mascot={mascot} sparkle={sparkle}>
      <Text style={styles.title}>Picture Pick</Text>
      <Text style={styles.subtitle}>{tagline}</Text>
      <View style={styles.grid}>
        {contentPack.map(word => (
          <Animated.View key={word} style={[styles.gridItem, gridFloat, { backgroundColor: 'rgba(255,255,255,0.05)' }]}>
            <Text style={styles.picEmoji}>🖼️</Text>
            <Text style={[styles.picLabel, { color: accent }]}>{word}</Text>
          </Animated.View>
        ))}
      </View>
    </BaseCard>
  )
}

const FloatingLetter = ({ char, accent, delay }: { char: string; accent: string; delay: number }) => {
  const float = useFloat(delay)
  const floatStyle = useAnimatedStyle(() => ({ transform: [{ translateY: float.value }] }))
  return (
    <Animated.View style={[styles.letter, { borderColor: accent }, floatStyle]}>
      <Text style={[styles.letterText, { color: accent }]}>{char.toUpperCase()}</Text>
    </Animated.View>
  )
}

const SpellingBlocksPreview = (props: TemplatePreviewProps) => {
  const { accent, background, mascot, sparkle, contentPack, tagline } = props
  const letters = useMemo(() => contentPack[0]?.split('') ?? [], [contentPack])
  return (
    <BaseCard accent={accent} background={background} mascot={mascot} sparkle={sparkle}>
      <Text style={styles.title}>Block Spell</Text>
      <Text style={styles.subtitle}>{tagline}</Text>
      <View style={styles.letterRow}>
        {letters.map((char, idx) => (
          <FloatingLetter key={char + idx} char={char} accent={accent} delay={idx * 200} />
        ))}
      </View>
      <View style={[styles.tagCard, { borderColor: accent }]}>
        <Text style={styles.tagCardText}>拖到一起拼出 {contentPack[0]}</Text>
      </View>
    </BaseCard>
  )
}

const SentenceChantPreview = (props: TemplatePreviewProps) => {
  const { accent, background, mascot, sparkle, contentPack, tagline } = props
  const { scale } = usePulse()
  const waveStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }))
  return (
    <BaseCard accent={accent} background={background} mascot={mascot} sparkle={sparkle}>
      <Text style={styles.title}>Chant Time</Text>
      <Text style={styles.subtitle}>{tagline}</Text>
      <Animated.View style={[styles.waveBox, { borderColor: accent }, waveStyle]}>
        <View style={[styles.waveBar, { height: 26, backgroundColor: accent }]} />
        <View style={[styles.waveBar, { height: 18, backgroundColor: accent }]} />
        <View style={[styles.waveBar, { height: 30, backgroundColor: accent }]} />
        <View style={[styles.waveBar, { height: 14, backgroundColor: accent }]} />
      </Animated.View>
      <View style={[styles.tagCard, { borderColor: accent }]}>
        <Text style={styles.tagCardText}>{contentPack[0]}</Text>
      </View>
    </BaseCard>
  )
}

const LetterDragPreview = (props: TemplatePreviewProps) => {
  const { accent, background, mascot, sparkle, contentPack, tagline } = props
  const letters = useMemo(() => (contentPack[0] ?? '').split(''), [contentPack])
  const float = useFloat()
  const floatStyle = useAnimatedStyle(() => ({ transform: [{ translateY: float.value }] }))
  return (
    <BaseCard accent={accent} background={background} mascot={mascot} sparkle={sparkle}>
      <Text style={styles.title}>Letter Drop</Text>
      <Text style={styles.subtitle}>{tagline}</Text>
      <View style={styles.dragPreviewArea}>
        <View style={styles.ghostRow}>
          {letters.map((char, idx) => (
            <View key={char + idx} style={[styles.ghostSlot, { borderColor: accent }]}>
              <Text style={[styles.ghostText, { color: accent }]}>{char}</Text>
            </View>
          ))}
        </View>
        <View style={styles.floatLetters}>
          {letters.map((char, idx) => (
            <Animated.View
              key={char + idx + '-float'}
              style={[styles.floatingLetter, { backgroundColor: 'rgba(255,255,255,0.1)' }, floatStyle]}
            >
              <Text style={[styles.letterText, { color: accent }]}>{char.toUpperCase()}</Text>
            </Animated.View>
          ))}
        </View>
      </View>
    </BaseCard>
  )
}

export const templatePreviewMap: Record<string, React.ComponentType<TemplatePreviewProps>> = {
  'word-magic': WordMagicPreview,
  'sound-chase': SoundChasePreview,
  'picture-pick': PicturePickPreview,
  'spelling-blocks': SpellingBlocksPreview,
  'sentence-chant': SentenceChantPreview,
  'letter-drop': LetterDragPreview,
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    padding: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  glow: {
    position: 'absolute',
    top: -12,
    bottom: -12,
    left: -12,
    right: -12,
    borderRadius: 22,
    borderWidth: 2,
  },
  mascot: {
    position: 'absolute',
    top: 10,
    right: 12,
    fontSize: 18,
  },
  sparkle: {
    position: 'absolute',
    bottom: 10,
    right: 12,
    fontSize: 18,
    opacity: 0.7,
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  title: {
    fontWeight: '900',
    color: palette.text,
    fontSize: 18,
    letterSpacing: -0.2,
  },
  subtitle: {
    color: palette.muted,
    marginTop: 4,
  },
  roundBtn: {
    width: 62,
    height: 62,
    borderRadius: 31,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.24,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
  },
  roundBtnText: {
    fontWeight: '900',
    color: palette.night,
  },
  chipsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  wordChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  wordChipText: {
    fontWeight: '900',
    letterSpacing: 0.3,
  },
  character: {
    marginTop: 18,
    padding: 12,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
  },
  characterText: {
    marginTop: 10,
    fontWeight: '800',
    color: palette.text,
  },
  bubble: {
    alignSelf: 'center',
  },
  speaker: {
    width: 80,
    height: 80,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    marginTop: 12,
  },
  cardRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  picCard: {
    flex: 1,
    borderRadius: 14,
    padding: 10,
    borderWidth: 1,
    backgroundColor: 'rgba(255,255,255,0.04)',
    alignItems: 'center',
    gap: 8,
  },
  picEmoji: {
    fontSize: 28,
  },
  picLabel: {
    color: palette.text,
    fontWeight: '800',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 10,
  },
  gridItem: {
    width: '48%',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    gap: 8,
  },
  letterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 12,
  },
  letter: {
    width: 46,
    height: 52,
    borderRadius: 12,
    borderWidth: 2,
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterText: {
    fontWeight: '900',
    fontSize: 18,
  },
  tagCard: {
    marginTop: 12,
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  tagCardText: {
    color: palette.text,
    fontWeight: '800',
  },
  waveBox: {
    borderWidth: 2,
    padding: 10,
    borderRadius: 16,
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  waveBar: {
    width: 10,
    borderRadius: 6,
  },
  dragPreviewArea: {
    marginTop: 12,
    padding: 10,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.05)',
    gap: 10,
  },
  ghostRow: {
    flexDirection: 'row',
    gap: 8,
  },
  ghostSlot: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  ghostText: {
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  floatLetters: {
    flexDirection: 'row',
    gap: 6,
  },
  floatingLetter: {
    width: 42,
    height: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
})
