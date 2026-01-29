'use client';

import { useKeyboardSearch } from '@/lib/hooks';
import { Input } from './Input';

export function SearchBar({ value, onChange, placeholder = 'ابحث...' }: { value: string; onChange: (value: string) => void; placeholder?: string }) {
  useKeyboardSearch(() => {
    const element = document.getElementById('global-search');
    if (element) (element as HTMLInputElement).focus();
  });

  return (
    <Input
      id="global-search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      aria-label="بحث"
    />
  );
}
