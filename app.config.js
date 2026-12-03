const baseUrl = process.env.EXPO_BASE_URL ?? '/GYM-FOR-ALL-AGE';

export default {
  name: 'Tập đúng từ đầu',
  slug: 'gym-co-ban',
  version: '1.0.0',
  userInterfaceStyle: 'automatic',
  web: { bundler: 'metro', output: 'single', name: 'Tập đúng từ đầu' },
  ...(baseUrl ? { experiments: { baseUrl } } : {}),
};
