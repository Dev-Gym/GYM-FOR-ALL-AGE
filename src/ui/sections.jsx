import React, { createContext, useContext } from 'react';
import { View } from 'react-native';
import { Button, Surface } from './controls';
import { Heading, styles } from './content';

export const SectionNavigation = createContext(null);

export function Section({ id, title, children }) {
  const { setOffset } = useContext(SectionNavigation);
  return (
    <View
      onLayout={id ? event => setOffset(id, event.nativeEvent.layout.y) : undefined}
      style={{ gap: 14 }}
    >
      {title && <Heading>{title}</Heading>}
      {children}
    </View>
  );
}

export function Contents({ items, onSelect }) {
  const { jumpTo } = useContext(SectionNavigation);
  return (
    <Section id="contents">
      <Surface>
        <Heading small>Mục lục</Heading>
        <View style={styles.row}>
          {items.map(([id, label]) => (
            <Button key={id} label={`Đến mục ${label}`} onPress={() => { onSelect?.(id); jumpTo(id); }}>{label}</Button>
          ))}
        </View>
      </Surface>
    </Section>
  );
}
