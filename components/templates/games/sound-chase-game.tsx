import { useCallback, useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';

import { palette } from '@/constants/theme';

import { pickEmoji, usePulse, useRounds } from './common';
import type { TemplateGameProps } from './common';
import { styles } from './styles';

const SoundChaseGame = ({ accent, background, contentPack, rounds, tagline }: TemplateGameProps) => {
  const shuffleWords = useCallback((words: string[]) => [...words].sort(() => Math.random() - 0.5), []);
  const { round, totalRounds, advanceRound } = useRounds(rounds);
  const [target, setTarget] = useState(contentPack[0]);
  const [options, setOptions] = useState(() => shuffleWords(contentPack));
  const pulse = usePulse();
  const speakerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.scale.value }],
    opacity: pulse.opacity.value,
  }));

  useEffect(() => {
    setOptions(shuffleWords(contentPack));
    setTarget(shuffleWords(contentPack)[0]);
  }, [contentPack, shuffleWords]);

  const reroll = (shouldAdvance = false) => {
    if (shouldAdvance) advanceRound();
    const shuffled = shuffleWords(contentPack);
    setTarget(shuffled[0]);
    setOptions(shuffleWords(contentPack));
  };

  const handlePick = (word: string) => {
    if (word === target) {
      setTimeout(() => reroll(true), 600);
    }
  };

  return (
    <View style={[styles.gameSurface, { backgroundColor: background }]}>
      <Animated.View style={[styles.speaker, speakerStyle]}>
        <Text style={[styles.controlText, { color: accent }]}>🔊 “{target}”</Text>
      </Animated.View>
      <View style={styles.cardGrid}>
        {options.map((word) => (
          <Pressable
            key={word}
            onPress={() => handlePick(word)}
            style={({ pressed }) => [
              styles.choiceCard,
              { backgroundColor: palette.frostLight },
              pressed && { transform: [{ scale: 0.98 }] },
            ]}
          >
            <Text style={styles.wordEmoji}>{pickEmoji(word)}</Text>
            <Text style={[styles.choiceLabel, { color: accent }]}>{word}</Text>
          </Pressable>
        ))}
      </View>
      <Pressable
        onPress={() => reroll(true)}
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

export default SoundChaseGame;
