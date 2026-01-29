'use client';

import { Dropdown } from './Dropdown';

export function SortControl({ value, options, onChange }: { value: string; options: string[]; onChange: (value: string) => void }) {
  return <Dropdown label={`ترتيب: ${value}`} items={options} onSelect={onChange} />;
}
