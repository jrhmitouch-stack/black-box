'use client';

import Link from 'next/link';
import { useRecentList } from '@/lib/hooks';
import { publications } from '@/lib/data/publications';
import { episodes } from '@/lib/data/episodes';
import { products } from '@/lib/data/products';
import { Card } from './Card';

export function RecentViewed() {
  const items = useRecentList();

  const mapItem = (slug: string, type: string) => {
    if (type === 'publication') return publications.find((item) => item.slug === slug);
    if (type === 'episode') return episodes.find((item) => item.slug === slug);
    if (type === 'product') return products.find((item) => item.slug === slug);
    return null;
  };

  if (!items.length) return null;

  return (
    <section className="space-y-4">
      <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">اطلاعك الأخير</h3>
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((item) => {
          const data = mapItem(item.slug, item.type);
          if (!data) return null;
          const href = item.type === 'publication' ? `/publications/${item.slug}` : item.type === 'episode' ? `/channel/${item.slug}` : `/products/${item.slug}`;
          return (
            <Card key={item.slug}>
              <Link href={href} className="text-sm font-semibold text-brand-700">
                {'title' in data ? data.title : 'عنصر'}
              </Link>
              {'excerpt' in data && <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">{data.excerpt}</p>}
            </Card>
          );
        })}
      </div>
    </section>
  );
}
