import React from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useTheme } from './theme';

export function Button({ children, onPress, selected, label }) {
  const colors = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={selected === undefined ? undefined : { selected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { borderColor: selected ? colors.primary : colors.border, backgroundColor: selected ? colors.primary : colors.surface },
        pressed && styles.pressed,
      ]}
    >
      <Text style={{ color: selected ? colors.primaryText : colors.primary, fontWeight: '700' }}>{children}</Text>
    </Pressable>
  );
}

export function Surface({ children, alert }) {
  const colors = useTheme();
  return (
    <View style={[styles.surface, {
      backgroundColor: alert ? colors.notice : colors.surface,
      borderColor: alert ? colors.noticeText : colors.border,
    }]}>
      {children}
    </View>
  );
}

export function NumberField({ label, value, onChange }) {
  const colors = useTheme();
  return (
    <View style={styles.field}>
      <Text style={{ color: colors.text, fontWeight: '700' }}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        inputMode="decimal"
        value={value}
        onChangeText={onChange}
        style={[styles.input, { color: colors.text, backgroundColor: colors.surface, borderColor: colors.border }]}
      />
    </View>
  );
}

export function Table({ headers, rows }) {
  const colors = useTheme();
  return (
    <View style={[styles.table, { borderColor: colors.border }]}>
      {rows.map((row, index) => {
        let column = 0;
        return (
          <View key={index} style={[styles.tableRow, index > 0 && { borderTopWidth: 1, borderColor: colors.border }]}>
            {row.map(({ text, span, detail }, cell) => {
              const label = headers.slice(column, column + (span ?? 1)).join(' / ');
              column += span ?? 1;
              return (
                <View key={cell} style={styles.cell}>
                  <Text style={[styles.cellLabel, { color: colors.muted }]}>{label}</Text>
                  <Text style={[styles.cellText, { color: colors.text, fontWeight: detail || cell === 0 ? '700' : '400' }]}>{text}</Text>
                  {detail && <Text style={[styles.cellText, { color: colors.text }]}>{detail}</Text>}
                </View>
              );
            })}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  button: { minHeight: 44, paddingHorizontal: 14, paddingVertical: 9, justifyContent: 'center', borderWidth: 1, borderRadius: 24 },
  pressed: { opacity: 0.72 },
  surface: { borderWidth: 1, borderRadius: 16, padding: 16, gap: 10, flexGrow: 1 },
  field: { flex: 1, minWidth: 132, gap: 6 },
  input: { borderWidth: 1, borderRadius: 8, minHeight: 44, paddingHorizontal: 12, fontSize: 16 },
  table: { borderWidth: 1, borderRadius: 12, overflow: 'hidden' },
  tableRow: { padding: 14, gap: 8 },
  cell: { gap: 2 },
  cellLabel: { fontSize: 12, fontWeight: '700' },
  cellText: { fontSize: 15, lineHeight: 21 },
});
