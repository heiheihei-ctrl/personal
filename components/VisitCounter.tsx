import React, { useEffect, useState } from 'react';
import { useI18n } from '../i18n';

// Free, no-signup page-view counter (CORS enabled).
// Swap these values if you ever move to your own backend.
const COUNTER_BASE = 'https://abacus.jasoncameron.dev';
const NAMESPACE = 'yy-studio';
const COUNTER_KEY = 'site-visits';

const request = async (path: string, signal: AbortSignal): Promise<{ value?: unknown }> => {
  const res = await fetch(`${COUNTER_BASE}/${path}`, { signal });
  if (!res.ok) throw new Error(`counter ${res.status}`);
  return res.json();
};

// One request per page load, shared by every mount of this component
// (React StrictMode and route changes included). Counts the page open once.
let counterTask: Promise<number | null> | null = null;

function loadVisitCount(): Promise<number | null> {
  if (counterTask) return counterTask;

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 6000);
  const path = `${NAMESPACE}/${COUNTER_KEY}`;

  counterTask = (async () => {
    try {
      let data: { value?: unknown };
      try {
        data = await request(`hit/${path}`, controller.signal);
      } catch {
        // Hit may be rate-limited; read the current value instead.
        data = await request(`get/${path}`, controller.signal);
      }
      return typeof data.value === 'number' ? data.value : null;
    } catch {
      // Counter is decorative: stay hidden when the service is unreachable.
      return null;
    } finally {
      window.clearTimeout(timer);
    }
  })();

  return counterTask;
}

const VisitCounter: React.FC = () => {
  const { lang, m } = useI18n();
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    loadVisitCount().then((value) => {
      if (!cancelled && value !== null) setCount(value);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  if (count === null) return null;

  const formatted = count.toLocaleString(lang === 'zh' ? 'zh-CN' : 'en-US');
  const title = lang === 'zh' ? `本站累计打开 ${formatted} 次` : `This site has been opened ${formatted} times`;

  return (
    <span className="ml-2 text-[10px] normal-case tracking-normal opacity-40" title={title}>
      · {formatted} {m.footer.visits}
    </span>
  );
};

export default VisitCounter;
