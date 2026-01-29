'use client';

import { useEffect, useMemo, useState } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const stored = window.localStorage.getItem(key);
    if (stored) {
      setValue(JSON.parse(stored) as T);
    }
  }, [key]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}

export function useDebounce<T>(value: T, delay = 400) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const handler = window.setTimeout(() => setDebounced(value), delay);
    return () => window.clearTimeout(handler);
  }, [value, delay]);

  return debounced;
}

export function useFavorites() {
  const [favorites, setFavorites] = useLocalStorage<string[]>('sos-favorites', []);

  const toggleFavorite = (slug: string) => {
    setFavorites((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  return { favorites, toggleFavorite };
}

export function useThemePreference() {
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('sos-theme', 'light');

  useEffect(() => {
    const root = window.document.documentElement;
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const stored = window.localStorage.getItem('sos-theme');
    const active = stored ? theme : systemPrefersDark ? 'dark' : 'light';
    if (!stored && theme !== active) {
      setTheme(active);
    }
    root.classList.toggle('dark', active === 'dark');
  }, [theme]);

  return { theme, setTheme };
}

export function useRecentView(slug: string, type: string) {
  useEffect(() => {
    const key = 'sos-recent';
    const stored = window.localStorage.getItem(key);
    const parsed = stored ? (JSON.parse(stored) as { slug: string; type: string }[]) : [];
    const updated = [{ slug, type }, ...parsed.filter((item) => item.slug !== slug)].slice(0, 6);
    window.localStorage.setItem(key, JSON.stringify(updated));
  }, [slug, type]);
}

export function useRecentList() {
  const [items, setItems] = useState<{ slug: string; type: string }[]>([]);
  useEffect(() => {
    const stored = window.localStorage.getItem('sos-recent');
    setItems(stored ? JSON.parse(stored) : []);
  }, []);
  return items;
}

export function useKeyboardSearch(handler: () => void) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === '/' && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        handler();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handler]);
}

export function useToast() {
  const [messages, setMessages] = useState<{ id: number; text: string }[]>([]);

  const push = (text: string) => {
    const id = Date.now();
    setMessages((prev) => [...prev, { id, text }]);
    window.setTimeout(() => {
      setMessages((prev) => prev.filter((item) => item.id !== id));
    }, 3000);
  };

  return { messages, push };
}

export function useFilters<T>(items: T[], predicate: (item: T) => boolean) {
  return useMemo(() => items.filter(predicate), [items, predicate]);
}
