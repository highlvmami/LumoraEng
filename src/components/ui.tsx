import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '@/store/AppStore';

export const CONTENT_MAX_WIDTH = 620;

export function Screen({ children, scroll = true, style }: { children: React.ReactNode; scroll?: boolean; style?: ViewStyle }) {
  const { colors } = useApp();
  const insets = useSafeAreaInsets();
  const pad = { paddingTop: insets.top + 12, paddingHorizontal: 18, paddingBottom: 28 };
  // Geniş ekranlarda (web/masaüstü) içerik ortalanmış tek bir kolonda durur.
  const column: ViewStyle = { width: '100%', maxWidth: CONTENT_MAX_WIDTH, alignSelf: 'center' };
  if (!scroll) return <View style={[{ flex: 1, backgroundColor: colors.bg }, pad, column, style]}>{children}</View>;
  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={[pad, column, style]} showsVerticalScrollIndicator={false}>
      {children}
    </ScrollView>
  );
}

export function Title({ children, sub }: { children: React.ReactNode; sub?: string }) {
  const { colors } = useApp();
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={{ fontSize: 28, fontWeight: '800', color: colors.text, letterSpacing: -0.5 }}>{children}</Text>
      {sub ? <Text style={{ fontSize: 15, color: colors.sub, marginTop: 4 }}>{sub}</Text> : null}
    </View>
  );
}

export function Card({ children, style, onPress }: { children: React.ReactNode; style?: ViewStyle; onPress?: () => void }) {
  const { colors } = useApp();
  const base: ViewStyle = {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    ...shadow(colors.shadow),
  };
  if (onPress)
    return (
      <Pressable onPress={onPress} style={({ pressed }) => [base, style, pressed && { opacity: 0.85, transform: [{ scale: 0.99 }] }]}>
        {children}
      </Pressable>
    );
  return <View style={[base, style]}>{children}</View>;
}

export function GradientCard({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  const { colors } = useApp();
  return (
    <LinearGradient colors={colors.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[{ borderRadius: 22, padding: 18 }, style]}>
      {children}
    </LinearGradient>
  );
}

export function Chip({ label, active, onPress, color }: { label: string; active?: boolean; onPress?: () => void; color?: string }) {
  const { colors } = useApp();
  const c = color ?? colors.primary;
  return (
    <Pressable
      onPress={onPress}
      style={{
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: 999,
        backgroundColor: active ? c : colors.card,
        borderWidth: 1.5,
        borderColor: active ? c : colors.border,
      }}
    >
      <Text style={{ color: active ? '#fff' : colors.text, fontWeight: '700', fontSize: 14 }}>{label}</Text>
    </Pressable>
  );
}

export function Button({
  label, onPress, variant = 'primary', style, icon,
}: { label: string; onPress: () => void; variant?: 'primary' | 'soft' | 'good' | 'again'; style?: ViewStyle; icon?: React.ReactNode }) {
  const { colors } = useApp();
  const map = {
    primary: [colors.primary, '#fff'],
    soft: [colors.primarySoft, colors.primary],
    good: [colors.good, '#fff'],
    again: [colors.again, '#fff'],
  } as const;
  const [bg, fg] = map[variant];
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        { backgroundColor: bg, borderRadius: 16, paddingVertical: 15, paddingHorizontal: 18, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 8 },
        pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] },
        style,
      ]}
    >
      {icon}
      <Text style={{ color: fg, fontWeight: '800', fontSize: 16 }}>{label}</Text>
    </Pressable>
  );
}

export function ProgressBar({ value, color, height = 8, track }: { value: number; color?: string; height?: number; track?: string }) {
  const { colors } = useApp();
  return (
    <View style={{ height, borderRadius: height, backgroundColor: track ?? colors.cardAlt, overflow: 'hidden' }}>
      <View style={{ width: `${Math.max(0, Math.min(1, value)) * 100}%`, height: '100%', backgroundColor: color ?? colors.primary, borderRadius: height }} />
    </View>
  );
}

export function Muted({ children, style }: { children: React.ReactNode; style?: TextStyle }) {
  const { colors } = useApp();
  return <Text style={[{ color: colors.sub, fontSize: 14 }, style]}>{children}</Text>;
}

export function shadow(color: string): ViewStyle {
  return Platform.select<ViewStyle>({
    web: { boxShadow: `0 6px 20px ${color}` } as ViewStyle,
    default: { shadowColor: color, shadowOpacity: 1, shadowRadius: 14, shadowOffset: { width: 0, height: 6 }, elevation: 3 },
  })!;
}
