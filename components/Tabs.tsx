'use client';

import { cn } from './utils';

export function Tabs({
  tabs,
  active,
  onChange
}: {
  tabs: string[];
  active: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => onChange(tab)}
          className={cn(
            'rounded-full border px-4 py-2 text-sm font-medium transition',
            active === tab
              ? 'border-brand-500 bg-brand-50 text-brand-700 dark:border-brand-400 dark:bg-slate-800 dark:text-brand-200'
              : 'border-slate-200 text-slate-600 hover:border-brand-300 hover:text-brand-700 dark:border-slate-700 dark:text-slate-300'
          )}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
