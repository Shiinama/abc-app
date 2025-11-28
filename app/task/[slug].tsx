import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { Dimensions, Pressable, StyleSheet, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { RoundProgress } from '@/components/templates/games/common'
import { useGameProgressStore } from '@/components/templates/games/useGameProgressStore'
import { templateGameMap } from '@/components/templates/template-games'
import { templateSchemas } from '@/constants/templates'
import { palette } from '@/constants/theme'

type TemplateKey = keyof typeof templateSchemas

export default function TaskScreen() {
  const router = useRouter()
  const { slug } = useLocalSearchParams<{ slug: TemplateKey }>()
  const template = templateSchemas[slug]
  const GameComponent = templateGameMap[slug]
  const progressCurrent = useGameProgressStore(state => state.current)
  const progressTotal = useGameProgressStore(state => state.total)

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.stage}>
        <View style={styles.stageHeader}>
          <Pressable onPress={router.back} style={styles.backBtn}>
            <MaterialIcons name="arrow-back" size={18} color={palette.night} />
          </Pressable>
          <View style={styles.progressWrap}>
            <RoundProgress accent={template.accent} current={progressCurrent} total={progressTotal} />
          </View>
        </View>
        <View style={[styles.gameWrap, { shadowColor: template.accent }]}>
          <GameComponent
            accent={template.accent}
            background={template.background}
            mascot={template.mascot}
            sparkle={template.sparkle}
            contentPack={template.contentPack}
            tagline={template.tagline}
            rounds={template.rounds}
          />
        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  },
  stage: {
    flex: 1,
    minHeight: Dimensions.get('window').height,
    padding: 10,
    gap: 8,
  },
  stageHeader: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  backBtn: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: palette.frostSolid,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: palette.night,
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
  },
  progressWrap: {
    flex: 1,
    // justifyContent: 'center',
  },
  gameWrap: {
    flex: 1,
    marginTop: 10,
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: palette.night,
    shadowOpacity: 0.16,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 12 },
  },
})
