import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { buildSession } from '../training.mjs';
import { Surface, Table } from '../ui/controls';
import { BulletList, Choices, Copy, Grid, Heading, Link, Notice, styles } from '../ui/content';
import { Illustration } from '../ui/illustration';
import { Contents, Section } from '../ui/sections';
import { useTheme } from '../ui/theme';

const modes = [['eq', 'Có dụng cụ'], ['bw', 'Không dụng cụ']];
const durations = [[45, '45 phút'], [60, '60 phút']];
const workoutContents = [['session', 'Buổi tập mẫu'], ['exercises', 'Bài tập kèm hình']];
const adultContents = [
  ['profile', 'Chọn trình độ'],
  ['goals', 'Mục tiêu, lịch tập, tăng tạ'],
  ['technique', 'Kỹ thuật cần nắm chắc'],
  ...workoutContents,
];

function ExerciseCard({ exercise, guide }) {
  const video = search => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(exercise.n + search);
  return (
    <Surface>
      <Illustration name={exercise.n} guide={guide} />
      <Heading small>{exercise.n}</Heading>
      <Copy>{exercise.d}</Copy>
      <Copy kind="note">{exercise.t}</Copy>
      <View style={styles.row}>
        <Link url={video(' hướng dẫn kỹ thuật')}>Video tiếng Việt</Link>
        <Link url={video(' proper form tutorial')}>Video tiếng Anh</Link>
      </View>
    </Surface>
  );
}

function Condition({ condition, open, onToggle }) {
  const colors = useTheme();
  return (
    <Surface>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={condition.title}
        aria-expanded={open}
        onPress={onToggle}
        style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10, minHeight: 44 }}
      >
        <Copy kind="smallHeading" style={{ flex: 1 }}>{condition.title}</Copy>
        <Copy aria-hidden style={{ color: colors.primary }}>{open ? '−' : '+'}</Copy>
      </Pressable>
      {open && <><Copy>{condition.description}</Copy><BulletList items={condition.tips} /></>}
    </Surface>
  );
}

export function Training({ guide, forKids, profile, setProfile, mode, setMode, duration, setDuration }) {
  const [openConditions, setOpenConditions] = useState({});
  const profiles = forKids ? guide.kids : guide.adults;
  const profileLabel = forKids ? 'Tập theo nhóm tuổi' : 'Chọn trình độ';
  const program = profiles[profile] ?? Object.values(profiles)[0];
  const exercises = program[mode];
  const session = buildSession(exercises, duration, forKids);
  const rows = session.map(({ minutes, title, description }) => [
    { text: String(minutes) }, { text: title, detail: description },
  ]);
  rows.push([{ text: String(duration) }, { text: 'Tổng' }]);
  const contents = forKids
    ? [['profile', profileLabel], ...workoutContents, ['conditions', 'Vấn đề thường gặp'],
      ...guide.conditions.map((condition, index) => [`condition-${index}`, condition.title])]
    : adultContents;

  return (
    <>
      {forKids && <Notice>{guide.kidsNotice}</Notice>}
      <Contents items={contents} onSelect={id => {
        if (id.startsWith('condition-')) setOpenConditions(current => ({ ...current, [id]: true }));
      }} />
      <Section id="profile" title={profileLabel}>
        <Choices options={Object.keys(profiles).map(key => [key, key])} selected={profile} onChange={setProfile} label={profileLabel} />
        {forKids && <Surface><Heading small>Vì sao nhóm tuổi này tập như vậy?</Heading><Copy>{program.why}</Copy></Surface>}
      </Section>
      {!forKids && (
        <>
          <Section id="goals" title="Mục tiêu, lịch tập và tăng tạ">
            <Surface>
              <Heading small>Mục tiêu</Heading><Copy>{program.goal}</Copy>
              <Heading small>Chia lịch tập</Heading><BulletList items={program.sched} />
              <Heading small>Cách tăng mức tạ</Heading><BulletList items={program.prog} />
            </Surface>
          </Section>
          <Section id="technique" title="Kỹ thuật cần nắm chắc">
            <Surface alert><BulletList items={program.tech} /></Surface>
          </Section>
        </>
      )}
      <Section id="session" title="Buổi tập mẫu">
        <Choices options={modes} selected={mode} onChange={setMode} label="Loại bài tập" />
        <Choices options={durations} selected={duration} onChange={setDuration} label="Thời lượng" />
        <Table headers={['Phút', 'Nội dung']} rows={rows} />
        {forKids && profile === '3–6 tuổi' && (
          <Copy kind="note">Trẻ 3–6 tuổi khó tập liền 45 phút. Hãy chia thành nhiều lượt chơi 10–15 phút trong ngày.</Copy>
        )}
      </Section>
      <Section id="exercises" title="Hình minh họa và video hướng dẫn">
        <Copy kind="note">Hình minh họa tư thế bắt đầu và kết thúc khi có sơ đồ. Các liên kết mở kết quả tìm kiếm YouTube để bạn chọn video của huấn luyện viên có chứng chỉ.</Copy>
        <Grid items={exercises} renderItem={exercise => <ExerciseCard exercise={exercise} guide={guide} />} />
      </Section>
      {forKids && (
        <>
          <Section id="conditions" title="Vấn đề thường gặp ở trẻ">
            <Copy kind="note">Nhấn vào từng mục để mở hoặc thu gọn.</Copy>
          </Section>
          {guide.conditions.map((condition, index) => {
            const id = `condition-${index}`;
            return (
              <Section key={id} id={id}>
                <Condition condition={condition} open={Boolean(openConditions[id])}
                  onToggle={() => setOpenConditions(current => ({ ...current, [id]: !current[id] }))} />
              </Section>
            );
          })}
        </>
      )}
    </>
  );
}
