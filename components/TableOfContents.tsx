import Link from 'next/link';
import { TocItem } from '@/lib/utils';
import { cn } from './utils';

export function TableOfContents({ items }: { items: TocItem[] }) {
  if (!items.length) return null;
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 text-sm dark:border-slate-800 dark:bg-slate-900">
      <p className="mb-3 font-semibold text-slate-900 dark:text-slate-100">الفهرس</p>
      <ul className="space-y-2 text-slate-600 dark:text-slate-300">
        {items.map((item) => (
          <li key={item.id} className={cn(item.level === 3 && 'mr-4')}> 
            <Link href={`#${item.id}`} className="hover:text-brand-600">
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
