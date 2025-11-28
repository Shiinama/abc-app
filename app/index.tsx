import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import { useRouter } from 'expo-router'
import { useMemo } from 'react'
import { Dimensions, Pressable, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import Animated, {
  Extrapolation,
  interpolate,
  SharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated'
import { SafeAreaView } from 'react-native-safe-area-context'

import { palette } from '../constants/theme'

const tools = [
  { label: '学习记录', icon: 'auto-graph' },
  { label: '家长指南', icon: 'family-restroom' },
  { label: '小奖池', icon: 'emoji-events' },
  { label: '放松一下', icon: 'self-improvement' },
]

const focusBadges = [
  { label: '今日累计 12 星', icon: 'grade', color: palette.gold },
  { label: '语感节奏', icon: 'graphic-eq', color: palette.sky },
  { label: '手眼互动', icon: 'touch-app', color: palette.neon },
]

const adventureTracks = [
  {
    title: '识字启蒙',
    detail: '1-200 常见词',
    minutes: '3 分热身',
    slug: '/task/sound-chase',
    accent: palette.peach,
    background: '#FFF4E6',
    character: '🦄',
    badge: '轻松开启',
    tags: ['慢速跟读', '节奏拍手'],
    progress: 0.36,
    reward: '可得 4 颗星',
    vibe: '暖阳露营',
  },
  {
    title: '生活常用',
    detail: '201-600 日常词',
    minutes: '4 分挑战',
    slug: '/task/word-magic',
    accent: palette.sky,
    background: '#E6F6FF',
    character: '🧸',
    badge: '需要解锁',
    tags: ['听音选图', '稍快节奏'],
    progress: 0.12,
    reward: '闯关 +2 彩带',
    vibe: '风筝草地',
    locked: true,
  },
  {
    title: '进阶提升',
    detail: '601-1800 进阶',
    minutes: '5 分闯关',
    slug: '/task/picture-pick',
    accent: palette.violet,
    background: '#F2EDFF',
    character: '🚀',
    badge: '连对挑战',
    tags: ['配对字形', '彩带奖励'],
    progress: 0.08,
    reward: '解锁后送贴纸',
    vibe: '夜空起飞',
    locked: true,
  },
  {
    title: '句子跟读',
    detail: '故事小剧场',
    minutes: '2 分收尾',
    slug: '/task/sentence-chant',
    accent: palette.melon,
    background: '#FFEDEE',
    character: '🎤',
    badge: '柔声收尾',
    tags: ['一句跟读', '背景故事'],
    progress: 0.46,
    reward: '跟读掉彩带',
    vibe: '幕布舞台',
  },
  {
    title: '手眼互动',
    detail: '拖拽字母',
    minutes: '2 分小玩法',
    slug: '/task/letter-drop',
    accent: palette.neon,
    background: '#F3FFF4',
    character: '🧩',
    badge: '新玩法',
    tags: ['自动播报', '拖动匹配'],
    progress: 0.18,
    reward: '拼好送彩带',
    vibe: '绿色跳跳岛',
  },
]

type Track = (typeof adventureTracks)[number]

type AdventureCardProps = {
  track: Track
  idx: number
  cardWidth: number
  gap: number
  scrollX: SharedValue<number>
  onPress: () => void
}

const AdventureCard = ({ track, idx, cardWidth, gap, scrollX, onPress }: AdventureCardProps) => {
  const animatedStyle = useAnimatedStyle(() => {
    const inputRange = [(idx - 1) * (cardWidth + gap), idx * (cardWidth + gap), (idx + 1) * (cardWidth + gap)]
    const scale = interpolate(scrollX.value, inputRange, [0.92, 1, 0.92], Extrapolation.CLAMP)
    const translateY = interpolate(scrollX.value, inputRange, [20, 6, 20], Extrapolation.CLAMP)
    return { transform: [{ scale }, { translateY }] }
  }, [cardWidth, gap, idx, scrollX])

  return (
    <Pressable onPress={onPress} style={{ width: cardWidth }}>
      <Animated.View
        style={[
          styles.card,
          {
            backgroundColor: track.background,
            shadowColor: track.accent,
          },
          animatedStyle,
        ]}
      >
        <View style={styles.cardTop}>
          <View style={[styles.cardBadge, { backgroundColor: track.accent }]}>
            <Text style={[styles.cardBadgeText, { color: palette.night }]}>{track.badge}</Text>
          </View>
          <View style={styles.timeChip}>
            <MaterialIcons name="schedule" size={14} color={palette.night} />
            <Text style={styles.timeChipText}>{track.minutes}</Text>
          </View>
        </View>
        <Text style={styles.cardTitle}>{track.title}</Text>
        <Text style={styles.cardDetail}>{track.detail}</Text>
        <View style={styles.tagRow}>
          {track.tags.map(tag => (
            <View key={tag} style={[styles.tagChip, { borderColor: track.accent }]}>
              <Text style={[styles.tagChipText, { color: palette.night }]}>{tag}</Text>
            </View>
          ))}
        </View>
        <View style={styles.sceneRow}>
          <View style={[styles.character, { borderColor: track.accent }]}>
            <Text style={styles.characterEmoji}>{track.character}</Text>
            <Text style={styles.characterLabel}>{track.vibe}</Text>
          </View>
          <View style={styles.progressBlock}>
            <View style={styles.progressHead}>
              <MaterialIcons name="rocket-launch" size={16} color={palette.night} />
              <Text style={styles.progressText}>进度 {Math.round(track.progress * 100)}%</Text>
            </View>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${Math.round(track.progress * 100)}%`, backgroundColor: track.accent },
                ]}
              />
            </View>
            <Text style={styles.rewardText}>{track.reward}</Text>
          </View>
        </View>
        {track.locked ? (
          <View style={styles.locked}>
            <MaterialIcons name="lock" size={18} color={palette.night} />
            <Text style={styles.lockedText}>完成上一岛即可解锁</Text>
          </View>
        ) : (
          <View style={[styles.cta, { backgroundColor: track.accent }]}>
            <MaterialIcons name="play-arrow" size={18} color={palette.night} />
            <Text style={[styles.ctaText, { color: palette.night }]}>立即进入</Text>
          </View>
        )}
        <View style={styles.sparkles}>
          <Text style={styles.sparkle}>✨</Text>
          <Text style={styles.sparkle}>🎈</Text>
          <Text style={styles.sparkle}>💫</Text>
        </View>
      </Animated.View>
    </Pressable>
  )
}

export default function HomeScreen() {
  const router = useRouter()
  const scrollX = useSharedValue(0)
  const onScroll = useAnimatedScrollHandler(event => {
    scrollX.value = event.contentOffset.x
  })
  const cardWidth = useMemo(() => Dimensions.get('window').width * 0.78, [])
  const gap = 14

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false} bounces>
        <View style={styles.hero}>
          <View style={styles.heroBg}>
            <View style={[styles.blob, { backgroundColor: 'rgba(255, 200, 87, 0.28)', top: -40, left: -40 }]} />
            <View style={[styles.blob, { backgroundColor: 'rgba(124, 242, 196, 0.3)', top: -10, right: -30 }]} />
            <View style={[styles.blob, { backgroundColor: 'rgba(113, 216, 255, 0.2)', bottom: -40, left: 60 }]} />
          </View>
          <View style={styles.heroTopRow}>
            <View style={styles.heroTextBlock}>
              <Text style={styles.kicker}>Felix ABC · 语音乐园</Text>
              <Text style={styles.heroTitle}>挑一座岛，开启今天的冒险</Text>
              <Text style={styles.heroSub}>短节奏、跟读、手势三合一，5 分钟内进入学习状态。</Text>
            </View>
            <TouchableOpacity
              onPress={() => {
                router.push('/test')
              }}
              style={styles.avatarCard}
            >
              <Text style={styles.avatarEmoji}>🦊</Text>
              <View style={styles.avatarMeta}>
                <MaterialIcons name="bolt" size={14} color={palette.night} />
                <Text style={styles.avatarMetaText}>专注 92%</Text>
              </View>
              <View style={styles.avatarMeta}>
                <MaterialIcons name="emoji-events" size={14} color={palette.night} />
                <Text style={styles.avatarMetaText}>今日 1/3 站</Text>
              </View>
            </TouchableOpacity>
          </View>
          <View style={styles.heroActions}>
            <Pressable
              style={[styles.primaryBtn, { backgroundColor: palette.gold }]}
              onPress={() => router.push('/task/sound-chase' as any)}
            >
              <MaterialIcons name="play-arrow" size={18} color={palette.night} />
              <Text style={styles.primaryBtnText}>继续热身</Text>
            </Pressable>
            <View style={styles.heroBadges}>
              {focusBadges.map(badge => (
                <View key={badge.label} style={[styles.heroBadge, { backgroundColor: 'rgba(255,255,255,0.85)' }]}>
                  <MaterialIcons name={badge.icon as any} size={16} color={badge.color} />
                  <Text style={[styles.heroBadgeText, { color: palette.night }]}>{badge.label}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        <View style={styles.quickStrip}>
          {tools.map(tool => (
            <Pressable key={tool.label} style={styles.toolCard}>
              <MaterialIcons name={tool.icon as any} size={18} color={palette.night} />
              <Text style={styles.toolCardText}>{tool.label}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <View>
              <Text style={styles.sectionTitle}>冒险清单</Text>
              <Text style={styles.sectionSub}>左右滑动挑岛屿，解锁的站点会自动提醒</Text>
            </View>
            <View style={styles.sectionTag}>
              <MaterialIcons name="swipe" size={16} color={palette.night} />
              <Text style={styles.sectionTagText}>滑动查看</Text>
            </View>
          </View>
          <Animated.ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            decelerationRate="fast"
            snapToInterval={cardWidth + gap}
            snapToAlignment="center"
            contentContainerStyle={[
              styles.carousel,
              { paddingHorizontal: (Dimensions.get('window').width - cardWidth) / 2 },
            ]}
            onScroll={onScroll}
            scrollEventThrottle={16}
            bounces
          >
            {adventureTracks.map((track, idx) => (
              <AdventureCard
                key={track.title}
                track={track}
                idx={idx}
                cardWidth={cardWidth}
                gap={gap}
                scrollX={scrollX}
                onPress={() => !track.locked && router.push(track.slug as any)}
              />
            ))}
          </Animated.ScrollView>
        </View>

        <View style={styles.tipCard}>
          <MaterialIcons name="tips-and-updates" size={18} color={palette.night} />
          <View style={styles.tipTextWrap}>
            <Text style={styles.tipTitle}>小提示</Text>
            <Text style={styles.tipText}>锁定的关卡会在上一站达到 80% 后自动亮起，保持节奏就能拿到彩带。</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: palette.deep,
  },
  content: {
    paddingBottom: 20,
  },
  hero: {
    margin: 16,
    padding: 16,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.95)',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 10 },
    gap: 14,
  },
  heroBg: {
    ...StyleSheet.absoluteFillObject,
  },
  blob: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    transform: [{ rotate: '15deg' }],
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  heroTextBlock: {
    flex: 1,
    gap: 6,
  },
  kicker: {
    color: '#2E3C48',
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: palette.night,
    letterSpacing: -0.5,
  },
  heroSub: {
    color: '#3A4C57',
    lineHeight: 20,
  },
  avatarCard: {
    width: 120,
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 18,
    padding: 12,
    gap: 8,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
  },
  avatarEmoji: {
    fontSize: 34,
  },
  avatarMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  avatarMetaText: {
    fontWeight: '800',
    color: palette.night,
  },
  heroActions: {
    gap: 10,
  },
  primaryBtn: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
  },
  primaryBtnText: {
    fontWeight: '900',
    color: palette.night,
  },
  heroBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.04)',
  },
  heroBadgeText: {
    fontWeight: '800',
  },
  quickStrip: {
    marginHorizontal: 16,
    marginTop: 4,
    flexDirection: 'row',
    gap: 10,
  },
  toolCard: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 6 },
  },
  toolCardText: {
    fontWeight: '800',
    color: palette.night,
    fontSize: 12,
  },
  section: {
    marginTop: 16,
  },
  sectionHead: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: palette.text,
  },
  sectionSub: {
    color: palette.muted,
    marginTop: 4,
  },
  sectionTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 12,
  },
  sectionTagText: {
    fontWeight: '800',
    color: palette.text,
  },
  carousel: {
    paddingVertical: 16,
    gap: 14,
  },
  card: {
    borderRadius: 22,
    padding: 16,
    gap: 10,
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  cardBadgeText: {
    fontWeight: '900',
  },
  timeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  timeChipText: {
    fontWeight: '800',
    color: palette.night,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: palette.night,
  },
  cardDetail: {
    color: '#2F4D31',
    fontWeight: '700',
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    backgroundColor: 'rgba(255,255,255,0.85)',
  },
  tagChipText: {
    fontWeight: '800',
  },
  sceneRow: {
    flexDirection: 'row',
    gap: 12,
  },
  character: {
    width: 88,
    borderRadius: 16,
    padding: 10,
    borderWidth: 2,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  characterEmoji: {
    fontSize: 30,
  },
  characterLabel: {
    fontWeight: '800',
    color: palette.night,
    textAlign: 'center',
  },
  progressBlock: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    gap: 8,
  },
  progressHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  progressText: {
    fontWeight: '800',
    color: palette.night,
  },
  progressBar: {
    height: 10,
    borderRadius: 8,
    backgroundColor: 'rgba(0,0,0,0.06)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 8,
  },
  rewardText: {
    color: '#3D4E56',
  },
  cta: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  ctaText: {
    fontWeight: '900',
    color: palette.night,
  },
  locked: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(0,0,0,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  lockedText: {
    fontWeight: '800',
    color: palette.night,
  },
  sparkles: {
    flexDirection: 'row',
    gap: 8,
  },
  sparkle: {
    fontSize: 16,
  },
  tipCard: {
    margin: 16,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 18,
    padding: 14,
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
  },
  tipTextWrap: {
    flex: 1,
    gap: 2,
  },
  tipTitle: {
    fontWeight: '900',
    color: palette.night,
  },
  tipText: {
    color: '#3D4E56',
  },
})
