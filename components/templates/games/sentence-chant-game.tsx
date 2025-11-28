import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';

import { palette } from '@/constants/theme';

import { useFloat, useRounds } from './common';
import type { TemplateGameProps } from './common';
import { styles } from './styles';

const SentenceChantGame = ({ accent, background, contentPack, rounds, tagline }: TemplateGameProps) => {
  const { round, totalRounds, advanceRound } = useRounds(rounds);
  const [meter, setMeter] = useState(0.2);
  const sentence = contentPack.length ? contentPack[(round - 1) % contentPack.length] : '';
  const float = useFloat(8);
  const sceneFloat = useAnimatedStyle(() => ({ transform: [{ translateY: float.value }] }));

  useEffect(() => {
    const timer = setInterval(() => {
      setMeter((prev) => (prev + 0.18 > 1 ? 0.14 : prev + 0.18));
    }, 800);
    return () => clearInterval(timer);
  }, []);

  return (
    <View style={[styles.gameSurface, { backgroundColor: background }]}>
      <Animated.View style={[styles.scene, sceneFloat]}>
        <Text style={styles.sceneEmoji}>🎭</Text>
        <Text style={[styles.sceneLine, { color: accent }]}>{sentence}</Text>
      </Animated.View>
      <View style={styles.waveRow}>
        {[0, 1, 2, 3].map((i) => {
          const height = 16 + meter * (i + 1) * 6;
          return <View key={i} style={[styles.waveBar, { height, backgroundColor: accent }]} />;
        })}
      </View>
      <Pressable
        onPress={() => {
          setMeter(1);
          setTimeout(() => setMeter(0.3), 600);
        }}
        style={({ pressed }) => [
          styles.fullBtn,
          { backgroundColor: accent },
          pressed && { transform: [{ scale: 0.98 }] },
        ]}
      >
        <Text style={[styles.controlText, { color: palette.night }]}>🎤</Text>
      </Pressable>
      <Pressable
        onPress={advanceRound}
        style={({ pressed }) => [
          styles.controlBtn,
          { marginTop: 10 },
          pressed && { transform: [{ scale: 0.98 }] },
        ]}
      >
        <Text style={[styles.controlText, { color: accent }]}>⏭️</Text>
      </Pressable>
    </View>
  );
};

export default SentenceChantGame;
