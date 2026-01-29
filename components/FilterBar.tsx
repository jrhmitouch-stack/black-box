'use client';

import { Tabs } from './Tabs';

export function FilterBar({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (value: string) => void }) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{label}</p>
      <Tabs tabs={options} active={value} onChange={onChange} />
    </div>
  );
}
