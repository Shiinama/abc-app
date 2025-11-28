import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';

import { palette } from '@/constants/theme';

import { pickEmoji, useFloat, useRounds } from './common';
import type { TemplateGameProps } from './common';
import { styles } from './styles';

const PicturePickGame = ({ accent, background, contentPack, rounds, tagline }: TemplateGameProps) => {
  const [index, setIndex] = useState(0);
  const { round, totalRounds, advanceRound } = useRounds(rounds);
  const float = useFloat(12);
  const word = contentPack.length ? contentPack[index % contentPack.length] : '';
  const next = () => advanceRound();
  const heroFloat = useAnimatedStyle(() => ({ transform: [{ translateY: float.value }] }));

  useEffect(() => {
    if (!contentPack.length) return;
    setIndex((round - 1) % contentPack.length);
  }, [contentPack, round]);

  return (
    <View style={[styles.gameSurface, { backgroundColor: background }]}>
      <Animated.View style={[styles.heroCard, heroFloat]}>
        <Text style={styles.wordEmoji}>{pickEmoji(word)}</Text>
        <Text style={[styles.wordText, { color: accent }]}>{word}</Text>
      </Animated.View>
      <View style={styles.optionRow}>
        {contentPack.map((item) => (
          <Pressable
            key={item}
            onPress={() => setIndex(contentPack.indexOf(item))}
            style={({ pressed }) => [
              styles.optionBtn,
              { backgroundColor: item === word ? accent : palette.frost },
              pressed && { transform: [{ scale: 0.97 }] },
            ]}
          >
            <Text style={[styles.optionText, { color: item === word ? palette.night : accent }]}>{item}</Text>
          </Pressable>
        ))}
      </View>
      <Pressable
        onPress={next}
        style={({ pressed }) => [
          styles.fullBtn,
          { backgroundColor: accent },
          pressed && { transform: [{ scale: 0.98 }] },
        ]}
      >
        <Text style={[styles.controlText, { color: palette.night }]}>⏭️</Text>
      </Pressable>
    </View>
  );
};

export default PicturePickGame;
