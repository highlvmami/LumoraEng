import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, PanResponder, Platform, Pressable, Text, useWindowDimensions, View } from 'react-native';
import { posLabel, Word } from '@/data/words';
import { topicById } from '@/data/topics';
import { useApp } from '@/store/AppStore';
import { LEVEL_COLORS } from '@/theme';
import { Button, shadow } from './ui';

type Props = {
  words: Word[];
  onAnswer: (w: Word, knew: boolean) => void;
  footer?: React.ReactNode;
};

const SWIPE = 110;

// O2: sağa kaydır = Biliyorum, sola kaydır = Tekrar et
export function SwipeDeck({ words, onAnswer }: Props) {
  const { colors } = useApp();
  const { width, height } = useWindowDimensions();
  const cardW = Math.min(width - 36, 440);
  const cardH = Math.max(320, Math.min(460, height - 470));
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const pos = useRef(new Animated.ValueXY()).current;
  const flipAnim = useRef(new Animated.Value(1)).current;
  const state = useRef({ index, words, flipped, busy: false });
  state.current.index = index;
  state.current.words = words;
  state.current.flipped = flipped;

  useEffect(() => {
    setIndex(0);
    setFlipped(false);
    pos.setValue({ x: 0, y: 0 });
  }, [words, pos]);

  const flip = () => {
    const next = !state.current.flipped;
    setFlipped(next);
    flipAnim.setValue(0);
    Animated.timing(flipAnim, { toValue: 1, duration: 220, useNativeDriver: Platform.OS !== 'web' }).start();
  };

  const finish = (knew: boolean) => {
    if (state.current.busy) return;
    const w = state.current.words[state.current.index];
    if (!w) return;
    state.current.busy = true;
    if (Platform.OS !== 'web') Haptics.impactAsync(knew ? Haptics.ImpactFeedbackStyle.Light : Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    Animated.timing(pos, {
      toValue: { x: (knew ? 1 : -1) * (width + 200), y: 40 },
      duration: 230,
      useNativeDriver: Platform.OS !== 'web',
    }).start(() => {
      onAnswer(w, knew);
      setFlipped(false);
      setIndex((i) => i + 1);
      pos.setValue({ x: 0, y: 0 });
      state.current.busy = false;
    });
  };
  const finishRef = useRef(finish);
  finishRef.current = finish;
  const flipRef = useRef(flip);
  flipRef.current = flip;

  const pan = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 4,
        onPanResponderMove: (_, g) => pos.setValue({ x: g.dx, y: g.dy * 0.25 }),
        onPanResponderRelease: (_, g) => {
          if (g.dx > SWIPE || g.vx > 0.8) finishRef.current(true);
          else if (g.dx < -SWIPE || g.vx < -0.8) finishRef.current(false);
          else {
            if (Math.abs(g.dx) < 6 && Math.abs(g.dy) < 6) flipRef.current();
            Animated.spring(pos, { toValue: { x: 0, y: 0 }, useNativeDriver: Platform.OS !== 'web', friction: 6 }).start();
          }
        },
      }),
    [pos],
  );

  const word = words[index];
  const nextWord = words[index + 1];
  const rotate = pos.x.interpolate({ inputRange: [-300, 0, 300], outputRange: ['-12deg', '0deg', '12deg'] });
  const knowOpacity = pos.x.interpolate({ inputRange: [0, SWIPE], outputRange: [0, 1], extrapolate: 'clamp' });
  const againOpacity = pos.x.interpolate({ inputRange: [-SWIPE, 0], outputRange: [1, 0], extrapolate: 'clamp' });
  const nextScale = pos.x.interpolate({ inputRange: [-300, 0, 300], outputRange: [1, 0.94, 1], extrapolate: 'clamp' });

  if (!word) return null;

  return (
    <View style={{ alignItems: 'center' }}>
      <Text style={{ color: colors.sub, fontWeight: '700', marginBottom: 10 }}>
        {index + 1} / {words.length}
      </Text>
      <View style={{ width: cardW, height: cardH }}>
        {nextWord ? (
          <Animated.View style={{ position: 'absolute', width: cardW, height: cardH, transform: [{ scale: nextScale }] }}>
            <CardFace word={nextWord} flipped={false} />
          </Animated.View>
        ) : null}
        <Animated.View
          {...pan.panHandlers}
          style={{ position: 'absolute', width: cardW, height: cardH, transform: [{ translateX: pos.x }, { translateY: pos.y }, { rotate }] }}
        >
          <Animated.View style={{ flex: 1, opacity: flipAnim.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1] }) }}>
            <CardFace word={word} flipped={flipped} />
          </Animated.View>
          <Animated.View style={[stamp, { left: 18, borderColor: colors.good, opacity: knowOpacity, transform: [{ rotate: '-12deg' }] }]}>
            <Text style={{ color: colors.good, fontWeight: '900', fontSize: 20 }}>BİLİYORUM</Text>
          </Animated.View>
          <Animated.View style={[stamp, { right: 18, borderColor: colors.again, opacity: againOpacity, transform: [{ rotate: '12deg' }] }]}>
            <Text style={{ color: colors.again, fontWeight: '900', fontSize: 20 }}>TEKRAR</Text>
          </Animated.View>
        </Animated.View>
      </View>
      <View style={{ flexDirection: 'row', gap: 12, marginTop: 18, width: cardW }}>
        <Button
          label="Tekrar et"
          variant="again"
          style={{ flex: 1 }}
          onPress={() => finish(false)}
          icon={<Ionicons name="refresh" size={18} color="#fff" />}
        />
        <Button
          label="Biliyorum"
          variant="good"
          style={{ flex: 1 }}
          onPress={() => finish(true)}
          icon={<Ionicons name="checkmark" size={20} color="#fff" />}
        />
      </View>
      <Pressable onPress={flip} style={{ marginTop: 12, padding: 6 }}>
        <Text style={{ color: colors.sub, fontSize: 13 }}>Karta dokun: anlamı göster · Kaydır: cevapla</Text>
      </Pressable>
    </View>
  );
}

const stamp = {
  position: 'absolute' as const,
  top: 22,
  borderWidth: 3,
  borderRadius: 10,
  paddingHorizontal: 10,
  paddingVertical: 4,
};

function CardFace({ word, flipped }: { word: Word; flipped: boolean }) {
  const { colors } = useApp();
  const topic = topicById(word.t);
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.card,
        borderRadius: 28,
        padding: 24,
        borderWidth: 1,
        borderColor: colors.border,
        ...shadow(colors.shadow),
      }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View style={{ backgroundColor: LEVEL_COLORS[word.l], borderRadius: 8, paddingHorizontal: 9, paddingVertical: 3 }}>
          <Text style={{ color: '#fff', fontWeight: '800', fontSize: 13 }}>{word.l}</Text>
        </View>
        <Text style={{ color: colors.sub, fontSize: 13, fontWeight: '600' }}>
          {topic.emoji} {topic.title}
        </Text>
      </View>

      {!flipped ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: 42, fontWeight: '800', color: colors.text, textAlign: 'center', letterSpacing: -0.5 }}>{word.w}</Text>
          <Text style={{ fontSize: 16, color: colors.sub, marginTop: 8, fontStyle: 'italic' }}>
            {posLabel(word.p)}
            {word.s ? ` · ${word.s}` : ''}
          </Text>
          <View style={{ marginTop: 34, flexDirection: 'row', alignItems: 'center', gap: 6, opacity: 0.7 }}>
            <Ionicons name="hand-left-outline" size={16} color={colors.sub} />
            <Text style={{ color: colors.sub, fontSize: 14 }}>Anlamı için dokun</Text>
          </View>
        </View>
      ) : (
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <Text style={{ fontSize: 20, fontWeight: '700', color: colors.sub, textAlign: 'center' }}>{word.w}</Text>
          <Text style={{ fontSize: 30, fontWeight: '800', color: colors.primary, textAlign: 'center', marginTop: 6 }}>{word.tr}</Text>
          <View style={{ height: 1, backgroundColor: colors.border, marginVertical: 22 }} />
          {word.ex ? (
            <View style={{ backgroundColor: colors.cardAlt, borderRadius: 16, padding: 14 }}>
              <Text style={{ fontSize: 12, fontWeight: '800', color: colors.sub, marginBottom: 6, letterSpacing: 0.5 }}>ÖRNEK KULLANIM</Text>
              <Highlighted text={word.ex} word={word.w} />
              <Text style={{ fontSize: 15, color: colors.sub, marginTop: 6 }}>{word.exTr}</Text>
            </View>
          ) : (
            <Text style={{ color: colors.sub, textAlign: 'center' }}>Örnek cümle yakında eklenecek.</Text>
          )}
        </View>
      )}
    </View>
  );
}

function Highlighted({ text, word }: { text: string; word: string }) {
  const { colors } = useApp();
  const stem = word.split(/[ ,]/)[0].toLowerCase().replace(/e$/, '');
  const parts = text.split(/(\s+)/);
  return (
    <Text style={{ fontSize: 17, color: colors.text, lineHeight: 24 }}>
      {parts.map((p, i) =>
        stem.length > 1 && p.toLowerCase().startsWith(stem) ? (
          <Text key={i} style={{ fontWeight: '800', color: colors.primary }}>
            {p}
          </Text>
        ) : (
          p
        ),
      )}
    </Text>
  );
}
