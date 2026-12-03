import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, G, Line, Text } from 'react-native-svg';
import { useTheme } from './theme';

function Pose({ frame, colors }) {
  const [head, shoulder, elbow, wrist, hip, knee, ankle] = frame.j;
  const limbs = [[shoulder, hip], [shoulder, elbow], [elbow, wrist], [hip, knee], [knee, ankle]];
  for (const [x1, y1, x2, y2] of frame.l || []) limbs.push([[x1, y1], [x2, y2]]);

  return (
    <>
      <Line x1={0} y1={90} x2={120} y2={90} stroke={colors.border} strokeWidth={2} />
      {Boolean(frame.b) && <Line x1={20} y1={10} x2={100} y2={10} stroke={colors.text} strokeWidth={3} />}
      {limbs.map(([[x1, y1], [x2, y2]], index) => (
        <Line key={index} x1={x1} y1={y1} x2={x2} y2={y2} stroke={colors.primary} strokeWidth={4} strokeLinecap="round" />
      ))}
      <Circle cx={head[0]} cy={head[1]} r={6} fill={colors.text} />
    </>
  );
}

export function Illustration({ name, guide }) {
  const colors = useTheme();
  const match = guide.illustrationKeywords.find(([pattern]) => new RegExp(pattern, 'i').test(name));
  if (!match) return null;

  const frames = guide.illustrations[match[1]];
  const labels = frames.length === 1 ? ['Giữ tư thế'] : ['Bắt đầu', 'Kết thúc'];
  return (
    <View accessible accessibilityRole="image" accessibilityLabel={`Hình minh họa ${name}`}
      style={{ backgroundColor: colors.background, borderRadius: 10, overflow: 'hidden' }}>
      <Svg width="100%" height={135} viewBox={`0 0 ${125 * frames.length} 105`}>
        {frames.map((frame, index) => (
          <G key={labels[index]} x={125 * index}>
            <Pose frame={frame} colors={colors} />
            <Text x={4} y={102} fontSize={9} fill={colors.muted}>{labels[index]}</Text>
          </G>
        ))}
      </Svg>
    </View>
  );
}
