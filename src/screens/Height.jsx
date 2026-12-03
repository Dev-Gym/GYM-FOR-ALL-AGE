import React, { useState } from 'react';
import { View } from 'react-native';
import { estimateHeight } from '../training.mjs';
import { NumberField, Surface, Table } from '../ui/controls';
import { Blocks, Choices, Copy, Grid, Heading, Link, Notice, styles } from '../ui/content';
import { Illustration } from '../ui/illustration';
import { Contents, Section } from '../ui/sections';
import { useTheme } from '../ui/theme';

const children = [['m', 'Bé trai'], ['f', 'Bé gái']];

function Calculator({ height }) {
  const [father, setFather] = useState('');
  const [mother, setMother] = useState('');
  const [child, setChild] = useState('m');
  const colors = useTheme();
  return (
    <Surface>
      <Copy>{height.calculatorIntro}</Copy>
      <View style={styles.row}>
        <NumberField label="Chiều cao bố (cm)" value={father} onChange={setFather} />
        <NumberField label="Chiều cao mẹ (cm)" value={mother} onChange={setMother} />
      </View>
      <Copy kind="smallHeading">Giới tính của bé</Copy>
      <Choices options={children} selected={child} onChange={setChild} label="Giới tính của bé" />
      <Copy aria-live="polite" accessibilityLiveRegion="polite" style={{ fontWeight: '800', color: colors.primary }}>
        {estimateHeight(father, mother, child)}
      </Copy>
      <Copy kind="note">{height.calculatorNote}</Copy>
    </Surface>
  );
}

function Activity({ item, guide }) {
  const [name, description, dose, reason, check, caution] = item;
  const video = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(name + ' cho trẻ em hướng dẫn');
  return (
    <Surface>
      {guide && <Illustration name={name} guide={guide} />}
      <Heading small>{name}</Heading>
      <Copy>{description}</Copy>
      <Copy><Copy style={{ fontWeight: '700' }}>Liều lượng: </Copy>{dose}</Copy>
      <Copy><Copy style={{ fontWeight: '700' }}>Vì sao: </Copy>{reason}</Copy>
      <Copy><Copy style={{ fontWeight: '700' }}>Phụ huynh kiểm tra: </Copy>{check}</Copy>
      <Copy><Copy style={{ fontWeight: '700' }}>Lưu ý: </Copy>{caution}</Copy>
      <Link url={video}>Xem video hướng dẫn</Link>
    </Surface>
  );
}

export function Height({ guide, age, setAge }) {
  const height = guide.height;
  const sections = Object.entries(height.sections);
  const week = height.weeks[age] ?? Object.values(height.weeks)[0];
  const sectionContent = {
    s1: <Calculator height={height} />,
    s3: (
      <>
        <Copy>{height.weekIntro}</Copy>
        <Choices options={Object.keys(height.weeks).map(key => [key, key])} selected={age} onChange={setAge} label="Nhóm tuổi" />
        <Table headers={['Ngày', 'Nội dung', 'Thời lượng']} rows={week.map(row => row.map(text => ({ text })))} />
      </>
    ),
    s4: <><Copy kind="note">{height.exercisesIntro}</Copy><Grid items={height.exercises} renderItem={item => <Activity item={item} guide={guide} />} /></>,
    s5: <><Copy>{height.activitiesIntro}</Copy><Grid items={height.activities} renderItem={item => <Activity item={item} />} /></>,
    s8: height.sources.map(({ title, url, description }) => (
      <Surface key={url}><Link url={url}>{title}</Link><Copy>{description}</Copy></Surface>
    )),
  };

  return (
    <>
      <Notice>{height.notice}</Notice>
      <Contents items={sections.map(([id, section]) => [id, section.title])} />
      {sections.map(([id, section]) => (
        <Section key={id} id={id} title={section.title}>
          {section.blocks ? <Blocks items={section.blocks} /> : sectionContent[id]}
        </Section>
      ))}
    </>
  );
}
