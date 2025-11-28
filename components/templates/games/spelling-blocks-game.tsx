import { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';

import { palette } from '@/constants/theme';

import { useFloat, useRounds } from './common';
import type { TemplateGameProps } from './common';
import { styles } from './styles';

const SpellingBlocksGame = ({ accent, background, contentPack, rounds, tagline }: TemplateGameProps) => {
  const { round, totalRounds, advanceRound } = useRounds(rounds);
  const targetWord = useMemo(
    () => (contentPack.length ? contentPack[(round - 1) % contentPack.length] : ''),
    [contentPack, round],
  );
  const shuffleLetters = useCallback((word: string) => word.split('').sort(() => Math.random() - 0.5), []);
  const [pool, setPool] = useState(() => shuffleLetters(targetWord));
  const [picked, setPicked] = useState<number[]>([]);
  const assembled = picked.map((idx) => pool[idx]).join('');
  const float = useFloat(6);
  const letterFloat = useAnimatedStyle(() => ({ transform: [{ translateY: float.value }] }));

  const reset = useCallback(() => {
    setPool(shuffleLetters(targetWord));
    setPicked([]);
  }, [shuffleLetters, targetWord]);

  const pop = () => setPicked((prev) => prev.slice(0, -1));

  useEffect(() => {
    reset();
  }, [reset, targetWord]);

  useEffect(() => {
    if (!targetWord) return;
    if (assembled.length !== targetWord.length) return;
    if (assembled.toLowerCase() !== targetWord.toLowerCase()) return;
    const timer = setTimeout(() => {
      advanceRound();
    }, 700);
    return () => clearTimeout(timer);
  }, [advanceRound, assembled, targetWord]);

  return (
    <View style={[styles.gameSurface, { backgroundColor: background }]}>
      <View style={styles.slotsRow}>
        {targetWord.split('').map((char, idx) => (
          <View key={char + idx} style={[styles.slot, { backgroundColor: palette.frostLight }]}>
            <Text style={[styles.slotText, { color: accent }]}>{assembled[idx]?.toUpperCase() ?? '_'}</Text>
          </View>
        ))}
      </View>
      <View style={styles.letterPool}>
        {pool.map((char, idx) => {
          const used = picked.includes(idx);
          return (
            <Pressable
              key={char + idx}
              disabled={used}
              onPress={() => setPicked((prev) => [...prev, idx])}
              style={({ pressed }) => [
                styles.letterBlock,
                {
                  backgroundColor: used ? palette.frostBold : palette.frost,
                  transform: [{ translateY: used ? 0 : float.value }],
                },
                pressed && { transform: [{ scale: 0.97 }] },
              ]}
            >
              <Text style={[styles.letterText, { color: accent }]}>{char.toUpperCase()}</Text>
            </Pressable>
          );
        })}
      </View>
      <View style={styles.controlsRow}>
        <Pressable
          onPress={pop}
          style={({ pressed }) => [
            styles.controlBtn,
            pressed && { transform: [{ scale: 0.98 }] },
          ]}
        >
          <Text style={[styles.controlText, { color: accent }]}>↩️</Text>
        </Pressable>
        <Pressable
          onPress={reset}
          style={({ pressed }) => [
            styles.controlBtn,
            { backgroundColor: accent },
            pressed && { transform: [{ scale: 0.98 }] },
          ]}
        >
          <Text style={[styles.controlText, { color: palette.night }]}>🔄</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default SpellingBlocksGame;
