import { StyleSheet } from 'react-native'

import { palette } from '@/constants/theme'

export const styles = StyleSheet.create({
  gameSurface: {
    flex: 1,
  },
  splashRow: {
    position: 'absolute',
    top: 10,
    right: 10,
    flexDirection: 'row',
    gap: 12,
  },
  orb: {
    width: 70,
    height: 70,
    borderRadius: 40,
    opacity: 0.3,
  },
  orbSmall: {
    width: 44,
    height: 44,
    borderRadius: 24,
    opacity: 0.4,
    backgroundColor: palette.frost,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  counter: {
    alignItems: 'flex-end',
  },
  counterValue: {
    fontSize: 20,
    fontWeight: '900',
  },
  mascotRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mascot: {
    fontSize: 32,
  },
  sparkle: {
    fontSize: 26,
    opacity: 0.7,
  },
  wordCard: {
    borderRadius: 18,
    padding: 18,
    alignItems: 'center',
    backgroundColor: palette.frostLight,
    shadowColor: palette.night,
    shadowOpacity: 0.14,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    gap: 6,
  },
  wordEmoji: {
    fontSize: 48,
  },
  wordText: {
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  controlsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  controlBtn: {
    flex: 1,
    padding: 12,
    borderRadius: 14,
    gap: 4,
  },
  controlText: {
    fontWeight: '900',
    color: palette.text,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: palette.frostLight,
  },
  chipText: {
    fontWeight: '800',
    color: palette.text,
  },
  speaker: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: palette.frostLight,
    alignItems: 'center',
    gap: 6,
  },
  cardGrid: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap',
  },
  choiceCard: {
    flex: 1,
    minWidth: '30%',
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
    gap: 6,
  },
  choiceLabel: {
    fontWeight: '800',
  },
  fullBtn: {
    padding: 14,
    borderRadius: 14,
    alignItems: 'center',
    shadowColor: palette.night,
    shadowOpacity: 0.16,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
  },
  heroCard: {
    alignItems: 'center',
    padding: 18,
    borderRadius: 18,
    backgroundColor: palette.frostLight,
    gap: 6,
  },
  optionRow: {
    flexDirection: 'row',
    gap: 10,
  },
  optionBtn: {
    flex: 1,
    padding: 12,
    borderRadius: 14,
    alignItems: 'center',
  },
  optionText: {
    fontWeight: '900',
  },
  slotsRow: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'center',
  },
  slot: {
    width: 56,
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slotText: {
    fontWeight: '900',
    fontSize: 18,
  },
  letterPool: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  letterBlock: {
    width: 64,
    height: 68,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterText: {
    fontWeight: '900',
    fontSize: 20,
  },
  waveRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
    height: 80,
    paddingHorizontal: 6,
  },
  waveBar: {
    flex: 1,
    borderRadius: 10,
  },
  scene: {
    padding: 14,
    borderRadius: 16,
    backgroundColor: palette.frostLight,
    alignItems: 'center',
    gap: 6,
  },
  sceneEmoji: {
    fontSize: 36,
  },
  sceneLine: {
    fontWeight: '800',
    textAlign: 'center',
  },
  progressShell: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  progressTrack: {
    flex: 1,
    height: 24,
    borderRadius: 12,
    backgroundColor: palette.nightTint,
    overflow: 'hidden',
  },
  progressFillThin: {
    height: '100%',
    borderRadius: 6,
  },
  progressHint: {
    fontWeight: '800',
    textAlign: 'right',
  },
  targetRow: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 100,
    gap: 20,
  },
  targetSlot: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  slotGhostText: {
    fontWeight: '900',
    fontSize: 60,
    color: palette.nightShade,
  },
  draggable: {
    position: 'absolute',
    width: 72,
    height: 92,
    borderRadius: 16,
    borderWidth: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    shadowColor: 'transparent',
    shadowOpacity: 0,
    shadowRadius: 0,
    shadowOffset: { width: 0, height: 0 },
  },
  draggableText: {
    fontWeight: '900',
    fontSize: 32,
  },
  letterCueShell: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterCueText: {
    fontWeight: '900',
    fontSize: 76,
    letterSpacing: 2,
    textShadowColor: palette.night,
    textShadowRadius: 18,
    opacity: 0.9,
  },
})
