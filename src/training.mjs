export function buildSession(exercises, duration, forKids) {
  const warmup = forKids ? (duration === 45 ? 8 : 10) : (duration === 45 ? 7 : 6);
  const cooldown = forKids ? (duration === 45 ? 7 : 8) : 6;
  const selected = forKids ? exercises : exercises.slice(0, duration === 45 ? 4 : 6);
  if (!selected.length) return [];

  const available = duration - warmup - cooldown;
  const perExercise = Math.floor(available / selected.length);
  const remainder = available % selected.length;
  return [
    { minutes: warmup, title: 'Khởi động', description: forKids
      ? 'Chơi vận động nhẹ, xoay khớp, chạy chậm.'
      : 'Đi bộ nhanh hoặc đạp xe nhẹ, xoay khớp, 1–2 hiệp nhẹ của bài đầu tiên.' },
    ...selected.map((exercise, index) => ({
      minutes: perExercise + (index === selected.length - 1 ? remainder : 0),
      title: exercise.n,
      description: `${exercise.d} Nghỉ giữa các hiệp, giữ kỹ thuật chuẩn.`,
    })),
    { minutes: cooldown, title: 'Hạ nhiệt và giãn cơ', description: 'Đi bộ chậm, giãn các nhóm cơ vừa tập, thở sâu.' },
  ];
}

export function estimateHeight(father, mother, child) {
  const values = [father.trim(), mother.trim()];
  const invalid = values.some(value => {
    if (!value) return false;
    const height = Number(value.replace(',', '.'));
    return !/^\d+(?:[.,]\d+)?$/.test(value) || height < 100 || height > 230;
  });
  if (invalid) return 'Nhập chiều cao từ 100 đến 230 cm';
  if (values.some(value => !value)) return 'Nhập chiều cao của bố và mẹ';

  const [first, second] = values.map(value => Number(value.replace(',', '.')));
  const adjustment = child === 'm' ? 6.5 : -6.5;
  return `≈ ${Math.round((first + second) / 2 + adjustment)} cm`;
}
