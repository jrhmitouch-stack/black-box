'use client';

import { useState } from 'react';

export function FAQAccordion({ items }: { items: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <div key={item.question} className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            className="flex w-full items-center justify-between text-right text-sm font-semibold text-slate-900 dark:text-slate-100"
            onClick={() => setOpen(open === index ? null : index)}
            aria-expanded={open === index}
          >
            {item.question}
            <span>{open === index ? '-' : '+'}</span>
          </button>
          {open === index && <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{item.answer}</p>}
        </div>
      ))}
    </div>
  );
}
