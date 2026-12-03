import { useEffect, useState } from 'react';
import bundledGuide from '../content/guide.json';

export function useGuide() {
  const [guide, setGuide] = useState(bundledGuide);

  useEffect(() => {
    const url = process.env.EXPO_PUBLIC_API_URL?.trim().replace(/\/+$/, '');
    if (!url) return;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    async function refresh() {
      try {
        const response = await fetch(`${url}/api/v1/guide`, { signal: controller.signal });
        if (!response.ok) return;
        const updated = await response.json();
        if (!controller.signal.aborted && Object.keys(bundledGuide).every(key => updated?.[key] != null)) {
          setGuide(updated);
        }
      } catch {
        // Keep the bundled guide available when the API is unreachable.
      } finally {
        clearTimeout(timeout);
      }
    }

    refresh();
    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  return guide;
}
