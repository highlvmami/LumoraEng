import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Line, Path, Text as SvgText } from 'react-native-svg';
import { useApp } from '@/store/AppStore';

// S1: basit çizgi grafik (0-100 aralığında yüzde değerleri)
export function LineChart({ points, height = 160 }: { points: { label: string; value: number }[]; height?: number }) {
  const { colors } = useApp();
  const W = 320;
  const padL = 30;
  const padR = 12;
  const padT = 12;
  const padB = 26;
  const iw = W - padL - padR;
  const ih = height - padT - padB;
  const n = points.length;
  const x = (i: number) => padL + (n <= 1 ? iw / 2 : (i / (n - 1)) * iw);
  const y = (v: number) => padT + ih - (Math.max(0, Math.min(100, v)) / 100) * ih;
  const d = points.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(p.value).toFixed(1)}`).join(' ');

  return (
    <View>
      <Svg width="100%" height={height} viewBox={`0 0 ${W} ${height}`}>
        {[0, 50, 100].map((g) => (
          <React.Fragment key={g}>
            <Line x1={padL} y1={y(g)} x2={W - padR} y2={y(g)} stroke={colors.border} strokeWidth={1} />
            <SvgText x={padL - 6} y={y(g) + 4} fontSize={10} fill={colors.sub} textAnchor="end">{g}</SvgText>
          </React.Fragment>
        ))}
        {n > 1 ? <Path d={d} stroke={colors.primary} strokeWidth={2.5} fill="none" strokeLinejoin="round" strokeLinecap="round" /> : null}
        {points.map((p, i) => (
          <Circle key={i} cx={x(i)} cy={y(p.value)} r={4} fill={colors.primary} />
        ))}
        {points.map((p, i) =>
          n <= 8 || i % Math.ceil(n / 6) === 0 ? (
            <SvgText key={`l${i}`} x={x(i)} y={height - 8} fontSize={9} fill={colors.sub} textAnchor="middle">{p.label}</SvgText>
          ) : null,
        )}
      </Svg>
    </View>
  );
}
