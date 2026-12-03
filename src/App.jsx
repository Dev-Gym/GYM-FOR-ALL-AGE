import React, { useEffect, useRef, useState } from 'react';
import { Platform, ScrollView, StatusBar, StyleSheet, View, useColorScheme, useWindowDimensions } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useGuide } from './guide';
import { Height } from './screens/Height';
import { Training } from './screens/Training';
import { Button, Surface } from './ui/controls';
import { Blocks, Choices, Copy, Heading, Notice } from './ui/content';
import { Section, SectionNavigation } from './ui/sections';
import { Theme, palettes } from './ui/theme';

const pages = [
  ['adult', 'Người lớn'],
  ['kids', 'Trẻ em'],
  ['height', 'Chiều cao'],
  ['nutrition', 'Ăn uống'],
  ['references', 'Nguồn tham khảo'],
];

function References({ references }) {
  return (
    <Section title="Nguồn tham khảo để kiểm chứng">
      <Copy>Hãy dùng ít nhất 2–3 nguồn để đối chiếu với trang này, đặc biệt khi bạn có chấn thương hoặc tập cho trẻ.</Copy>
      {references.map(({ title, description }) => (
        <Surface key={title}><Heading small>{title}</Heading><Copy>{description}</Copy></Surface>
      ))}
    </Section>
  );
}

export default function App() {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const colors = palettes[scheme];
  const { width } = useWindowDimensions();
  const guide = useGuide();
  const [page, setPage] = useState('adult');
  const [adult, setAdult] = useState('Mới tập');
  const [kid, setKid] = useState('3–6 tuổi');
  const [weekAge, setWeekAge] = useState('5–9 tuổi');
  const [mode, setMode] = useState('eq');
  const [duration, setDuration] = useState(45);
  const [showContents, setShowContents] = useState(false);
  const scroll = useRef(null);
  const offsets = useRef({});

  useEffect(() => {
    if (Platform.OS === 'web') {
      document.documentElement.lang = 'vi';
      document.documentElement.dataset.bsTheme = scheme;
      document.title = 'Tập đúng từ đầu – Cẩm nang gym cho mọi lứa tuổi';
    }
  }, [scheme]);

  const navigation = {
    setOffset(id, y) { offsets.current[id] = y; },
    jumpTo(id) {
      const offset = offsets.current[id];
      if (offset !== undefined) scroll.current?.scrollTo({ y: Math.max(0, offset - 12), animated: true });
    },
  };

  function changePage(value) {
    if (value === page) return;
    scroll.current?.scrollTo({ y: 0, animated: false });
    offsets.current = {};
    setShowContents(false);
    setPage(value);
  }

  const forKids = page === 'kids';
  const hasContents = page === 'adult' || forKids || page === 'height';
  return (
    <Theme.Provider value={colors}>
      <SafeAreaProvider>
        <SafeAreaView style={[styles.root, { backgroundColor: colors.background }]}>
          <StatusBar barStyle={scheme === 'dark' ? 'light-content' : 'dark-content'} />
          <View style={[styles.navigation, { backgroundColor: colors.background, borderColor: colors.border }]}>
            <View style={styles.container}>
              <Choices options={pages} selected={page} onChange={changePage} label="Chuyên mục" />
            </View>
          </View>
          <ScrollView
            ref={scroll}
            keyboardShouldPersistTaps="handled"
            scrollEventThrottle={96}
            onScroll={event => {
              const offset = offsets.current.contents;
              setShowContents(offset !== undefined && event.nativeEvent.contentOffset.y > offset + 160);
            }}
            contentContainerStyle={styles.scrollContent}
          >
            <View style={[styles.container, styles.content]} accessibilityRole="main">
              <View style={styles.hero}>
                <Copy kind="note" style={styles.heroLabel}>Cẩm nang gym cho mọi lứa tuổi</Copy>
                <Copy accessibilityRole="header" aria-level={1} style={[styles.title, width < 520 && styles.titleCompact]}>{guide.title}</Copy>
                <Copy style={styles.heroCopy}>{guide.intro}</Copy>
              </View>
              <Notice>{guide.notice}</Notice>
              <SectionNavigation.Provider value={navigation} key={page}>
                {(page === 'adult' || forKids) && (
                  <Training guide={guide} forKids={forKids} profile={forKids ? kid : adult} setProfile={forKids ? setKid : setAdult}
                    mode={mode} setMode={setMode} duration={duration} setDuration={setDuration} />
                )}
                {page === 'height' && <Height guide={guide} age={weekAge} setAge={setWeekAge} />}
                {page === 'nutrition' && (
                  <Section title={guide.nutrition.title}><Blocks items={guide.nutrition.blocks} /></Section>
                )}
                {page === 'references' && <References references={guide.references} />}
              </SectionNavigation.Provider>
              <Copy kind="note" style={styles.footer}>{guide.footer}</Copy>
            </View>
          </ScrollView>
          {hasContents && showContents && (
            <View style={styles.back}>
              <Button selected label="Về mục lục" onPress={() => navigation.jumpTo('contents')}>↑ Mục lục</Button>
            </View>
          )}
        </SafeAreaView>
      </SafeAreaProvider>
    </Theme.Provider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  container: { width: '100%', maxWidth: 1120, alignSelf: 'center' },
  navigation: { borderBottomWidth: 1, paddingHorizontal: 18, paddingVertical: 10 },
  scrollContent: { paddingHorizontal: 18, paddingTop: 18, paddingBottom: 32 },
  content: { gap: 24 },
  hero: { backgroundColor: '#1c3b30', borderRadius: 22, paddingHorizontal: 24, paddingVertical: 32, gap: 14 },
  heroLabel: { color: '#d7f5a7', fontWeight: '700' },
  title: { color: '#fff', fontSize: 42, lineHeight: 47, fontWeight: '800', maxWidth: 780 },
  titleCompact: { fontSize: 34, lineHeight: 40 },
  heroCopy: { color: '#e4efe7', maxWidth: 560 },
  footer: { marginTop: 12 },
  back: { position: 'absolute', right: 18, bottom: 28 },
});
