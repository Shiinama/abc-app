import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import { useRouter } from 'expo-router'
import { useMemo, useState } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { palette } from '../constants/theme'

const ageOptions = ['2 岁', '3 岁', '4 岁']
const expOptions = ['没上过课', '上过一点', '正在上课']
const minutesOptions = ['5 分钟', '10 分钟', '15 分钟']

export default function OnboardingScreen() {
  const router = useRouter()
  const [age, setAge] = useState('4 岁')
  const [experience, setExperience] = useState('没上过课')
  const [minutes, setMinutes] = useState('10 分钟')
  const [trialAnswer, setTrialAnswer] = useState<string | null>(null)

  const trialFeedback = useMemo(() => {
    if (!trialAnswer) return '点一张图片试试看，3 秒内给反馈。'
    if (trialAnswer === 'apple') return '对啦！保持这个节奏继续玩。'
    return '再试一次，声音可以重复播放。'
  }, [trialAnswer])

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false} bounces>
        <View style={styles.hero}>
          <View style={styles.blobOne} />
          <View style={styles.blobTwo} />
          <Text style={styles.heroTitle}>睡前 10 分钟小冒险</Text>
          <Text style={styles.heroSubtitle}>先选几项，马上试玩。</Text>
          <View style={styles.tagRow}>
            <Tag icon="child-care" label={`年龄：${age}`} />
            <Tag icon="schedule" label={`每天：${minutes}`} />
            <Tag icon="psychology" label={experience} />
          </View>
          <Pressable
            onPress={() => router.push('/task/sound-chase')}
            style={({ pressed }) => [styles.heroCta, pressed && { transform: [{ scale: 0.98 }] }]}
          >
            <MaterialIcons name="play-arrow" size={22} color={palette.night} />
            <Text style={styles.heroCtaText}>跳过填写，直接试玩</Text>
            <MaterialIcons name="chevron-right" size={20} color={palette.night} />
          </Pressable>
        </View>

        <View style={styles.formWrap}>
          <View style={styles.formStripe} />

          <View style={styles.section}>
            <SectionHeader title="孩子是谁（3 个选项）" />
            <OptionRow label="几岁了" options={ageOptions} value={age} onChange={setAge} />
            <OptionRow label="学过没" options={expOptions} value={experience} onChange={setExperience} />
            <OptionRow label="每天玩多久" options={minutesOptions} value={minutes} onChange={setMinutes} />
          </View>

          <View style={styles.section}>
            <SectionHeader title="试玩：听到 apple 点苹果" />
            <View style={styles.trialCard}>
              <View style={styles.trialPrompt}>
                <MaterialIcons name="hearing" size={20} color={palette.night} />
                <Text style={styles.trialPromptText}>“apple”</Text>
                <MaterialIcons name="replay" size={18} color={palette.night} />
              </View>
              <View style={styles.trialOptions}>
                {[
                  { id: 'apple', emoji: '🍎', label: '苹果', color: palette.gold },
                  { id: 'cat', emoji: '🐱', label: '小猫', color: palette.sky },
                  { id: 'car', emoji: '🚗', label: '小车', color: palette.coral },
                ].map(item => (
                  <Pressable
                    key={item.id}
                    onPress={() => setTrialAnswer(item.id)}
                    style={[
                      styles.trialOption,
                      { backgroundColor: item.color },
                      trialAnswer === item.id && styles.trialOptionActive,
                    ]}
                  >
                    <Text style={styles.trialEmoji}>{item.emoji}</Text>
                    <Text style={styles.trialLabel}>{item.label}</Text>
                  </Pressable>
                ))}
              </View>
              <Text style={styles.trialFeedback}>{trialFeedback}</Text>
            </View>
          </View>

          <View style={styles.section}>
            <SectionHeader title="动物主题 · 7 天起步" />
            <Pressable
              onPress={() => router.replace('/task/sound-chase')}
              style={({ pressed }) => [styles.finishBtn, pressed && { transform: [{ scale: 0.98 }] }]}
            >
              <Text style={styles.finishText}>完成登记，进入今晚路线</Text>
              <MaterialIcons name="arrow-forward" size={20} color={palette.night} />
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

function OptionRow({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: string[]
  value: string
  onChange: (val: string) => void
}) {
  return (
    <View style={styles.optionRow}>
      <Text style={styles.optionLabel}>{label}</Text>
      <View style={styles.optionChips}>
        {options.map(option => {
          const active = option === value
          return (
            <Pressable
              key={option}
              onPress={() => onChange(option)}
              style={[styles.chip, active && { backgroundColor: palette.neon, borderColor: palette.text }]}
            >
              <Text style={[styles.chipText, active && { color: palette.night }]}>{option}</Text>
            </Pressable>
          )
        })}
      </View>
    </View>
  )
}

function Tag({ icon, label }: { icon: any; label: string }) {
  return (
    <View style={styles.tag}>
      <MaterialIcons name={icon} size={16} color={palette.night} />
      <Text style={styles.tagText}>{label}</Text>
    </View>
  )
}

function SectionHeader({ title }: { title: string }) {
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionDot} />
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: palette.night,
  },
  scroll: {
    paddingBottom: 32,
  },
  hero: {
    backgroundColor: palette.deep,
    padding: 20,
    paddingBottom: 24,
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
    overflow: 'hidden',
    gap: 10,
  },
  blobOne: {
    position: 'absolute',
    width: 320,
    height: 320,
    borderRadius: 180,
    backgroundColor: palette.sky,
    top: -180,
    right: -140,
    opacity: 0.35,
  },
  blobTwo: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 120,
    backgroundColor: palette.coral,
    bottom: -100,
    left: -40,
    opacity: 0.25,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: palette.text,
    letterSpacing: -0.6,
  },
  heroSubtitle: {
    color: palette.muted,
    lineHeight: 20,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: palette.neon,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  tagText: {
    fontWeight: '800',
    color: palette.night,
  },
  heroCta: {
    marginTop: 4,
    alignSelf: 'flex-start',
    backgroundColor: palette.gold,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 8 },
    elevation: 5,
  },
  heroCtaText: {
    fontWeight: '900',
    color: palette.night,
    fontSize: 16,
  },
  formWrap: {
    marginTop: 16,
    marginHorizontal: 12,
    padding: 12,
    borderRadius: 22,
    overflow: 'hidden',
    gap: 18,
  },
  formStripe: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 8,
    right: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  section: {
    gap: 12,
    paddingHorizontal: 6,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: palette.neon,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: palette.text,
  },
  optionRow: {
    gap: 8,
  },
  optionLabel: {
    fontWeight: '800',
    color: palette.text,
  },
  optionChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  chipText: {
    fontWeight: '700',
    color: palette.text,
  },
  trialCard: {
    paddingVertical: 6,
    paddingHorizontal: 4,
    gap: 10,
  },
  trialPrompt: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  trialPromptText: {
    fontWeight: '900',
    color: palette.text,
    fontSize: 16,
  },
  trialOptions: {
    flexDirection: 'row',
    gap: 10,
  },
  trialOption: {
    flex: 1,
    borderRadius: 14,
    alignItems: 'center',
    paddingVertical: 12,
    gap: 6,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  trialOptionActive: {
    borderColor: palette.text,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  trialEmoji: {
    fontSize: 28,
  },
  trialLabel: {
    fontWeight: '800',
    color: palette.night,
  },
  trialFeedback: {
    color: palette.muted,
  },
  finishBtn: {
    marginTop: 6,
    backgroundColor: palette.neon,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  finishText: {
    fontWeight: '900',
    color: palette.night,
    fontSize: 16,
  },
})
