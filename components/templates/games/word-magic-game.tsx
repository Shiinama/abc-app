import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';

import { palette } from '@/constants/theme';

import { pickEmoji, useFloat, usePulse, useRounds } from './common';
import type { TemplateGameProps } from './common';
import { styles } from './styles';

const WordMagicGame = ({ accent, background, mascot, sparkle, contentPack, rounds, tagline }: TemplateGameProps) => {
  const [stars, setStars] = useState(2);
  const [chanting, setChanting] = useState(false);
  const float = useFloat(8);
  const pulse = usePulse();
  const { round, totalRounds, advanceRound } = useRounds(rounds);
  const word = contentPack.length ? contentPack[(round - 1) % contentPack.length] : '';
  const emoji = pickEmoji(word);
  const floatUp = useAnimatedStyle(() => ({ transform: [{ translateY: float.value }] }));
  const floatDown = useAnimatedStyle(() => ({ transform: [{ translateY: -float.value }] }));
  const wordScale = useAnimatedStyle(() => ({ transform: [{ scale: pulse.scale.value }] }));
  const chipFloat = useAnimatedStyle(() => ({ transform: [{ translateY: float.value }] }));

  useEffect(() => {
    if (!chanting) return;
    const timer = setTimeout(() => {
      setStars((prev) => prev + 1);
      setChanting(false);
    }, 1400);
    return () => clearTimeout(timer);
  }, [chanting]);

  return (
    <View style={[styles.gameSurface, { backgroundColor: background }]}>
      <View style={styles.splashRow}>
        <Animated.View style={[styles.orb, { backgroundColor: accent }, floatUp]} />
        <Animated.View style={[styles.orbSmall, floatDown]} />
      </View>
      <View style={styles.topRow}>
        <View style={styles.counter}>
          <Text style={[styles.counterValue, { color: accent }]}>⭐ {stars}</Text>
        </View>
      </View>
      <View style={styles.mascotRow}>
        <Text style={styles.mascot}>{mascot}</Text>
        <Text style={styles.sparkle}>{sparkle}</Text>
      </View>
      <Animated.View style={[styles.wordCard, wordScale]}>
        <Text style={styles.wordEmoji}>{emoji}</Text>
        <Text style={[styles.wordText, { color: accent }]}>{word.toUpperCase()}</Text>
      </Animated.View>
      <View style={styles.controlsRow}>
        <Pressable
          onPress={advanceRound}
          style={({ pressed }) => [
            styles.controlBtn,
            { backgroundColor: palette.frost },
            pressed && { transform: [{ scale: 0.98 }] },
          ]}
        >
          <Text style={[styles.controlText, { color: accent }]}>▶️</Text>
        </Pressable>
        <Pressable
          onPress={() => setChanting(true)}
          style={({ pressed }) => [
            styles.controlBtn,
            { backgroundColor: accent },
            pressed && { transform: [{ scale: 0.98 }] },
          ]}
        >
          <Text style={[styles.controlText, { color: palette.night }]}>🎤</Text>
        </Pressable>
      </View>
      <View style={styles.chipRow}>
        {contentPack.map((item) => (
          <Animated.View key={item} style={[styles.chip, chipFloat]}>
            <Text style={[styles.chipText, { color: accent }]}>{item}</Text>
          </Animated.View>
        ))}
      </View>
    </View>
  );
};

export default WordMagicGame;
