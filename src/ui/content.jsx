import React from 'react';
import { Linking, Platform, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Button, Surface, Table } from './controls';
import { useTheme } from './theme';

export function Copy({ children, kind, style, ...props }) {
  const colors = useTheme();
  return (
    <Text {...props} style={[styles.copy, styles[kind], {
      color: kind === 'note' ? colors.muted : colors.text,
    }, style]}>
      {children}
    </Text>
  );
}

export function Heading({ children, small }) {
  return <Copy accessibilityRole="header" aria-level={small ? 3 : 2} kind={small ? 'smallHeading' : 'heading'}>{children}</Copy>;
}

export function Choices({ options, selected, onChange, label }) {
  return (
    <View accessibilityRole="group" accessibilityLabel={label} style={styles.row}>
      {options.map(([value, text]) => (
        <Button key={value} selected={selected === value} onPress={() => onChange(value)}>{text}</Button>
      ))}
    </View>
  );
}

export function BulletList({ items }) {
  return (
    <View style={styles.list}>
      {items.map((item, index) => (
        <View key={index} style={styles.bulletItem}>
          <Copy aria-hidden>•</Copy>
          <Copy style={styles.bulletCopy}>{item}</Copy>
        </View>
      ))}
    </View>
  );
}

export function Notice({ children }) {
  const colors = useTheme();
  return <Surface alert><Copy style={{ color: colors.noticeText }}>{children}</Copy></Surface>;
}

export function Link({ url, children }) {
  const colors = useTheme();
  return (
    <Text
      accessibilityRole="link"
      href={url}
      hrefAttrs={{ target: '_blank', rel: 'noopener noreferrer' }}
      onPress={Platform.OS === 'web' ? undefined : () => Linking.openURL(url).catch(() => {})}
      style={{ color: colors.primary, fontWeight: '700', textDecorationLine: 'underline', lineHeight: 24 }}
    >
      {children}
    </Text>
  );
}

export function Blocks({ items }) {
  return items.map((block, index) => {
    switch (block.type) {
      case 'panel':
        return <Surface key={index} alert={block.alert}><Blocks items={block.children} /></Surface>;
      case 'heading':
        return <Heading key={index} small>{block.text}</Heading>;
      case 'list':
        return <BulletList key={index} items={block.items} />;
      case 'table':
        return <Table key={index} headers={block.headers} rows={block.rows} />;
      default:
        return <Copy key={index}>{block.text}</Copy>;
    }
  });
}

export function Grid({ items, renderItem }) {
  const { width } = useWindowDimensions();
  const columns = width >= 960 ? 3 : width >= 640 ? 2 : 1;
  const availableWidth = Math.min(width - 36, 1120);
  const cellWidth = (availableWidth - 14 * (columns - 1)) / columns;
  return (
    <View style={[styles.row, styles.grid]}>
      {items.map(item => <View key={item.n ?? item[0]} style={{ width: cellWidth, maxWidth: '100%' }}>{renderItem(item)}</View>)}
    </View>
  );
}

export const styles = StyleSheet.create({
  copy: { fontSize: 16, lineHeight: 25 },
  note: { fontSize: 14, lineHeight: 22 },
  heading: { fontSize: 26, lineHeight: 33, fontWeight: '800' },
  smallHeading: { fontSize: 18, lineHeight: 24, fontWeight: '800' },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start', gap: 8 },
  grid: { alignItems: 'stretch', gap: 14 },
  list: { gap: 6 },
  bulletItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  bulletCopy: { flex: 1 },
});
