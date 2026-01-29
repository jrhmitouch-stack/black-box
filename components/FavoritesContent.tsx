'use client';

import Link from 'next/link';
import { Card } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';
import { useFavorites } from '@/lib/hooks';
import { publications } from '@/lib/data/publications';
import { episodes } from '@/lib/data/episodes';
import { products } from '@/lib/data/products';

export function FavoritesContent() {
  const { favorites } = useFavorites();

  const items = [
    ...publications.map((item) => ({ ...item, kind: 'publication', href: `/publications/${item.slug}` })),
    ...episodes.map((item) => ({ ...item, kind: 'episode', href: `/channel/${item.slug}` })),
    ...products.map((item) => ({ ...item, kind: 'product', href: `/products/${item.slug}` }))
  ].filter((item) => favorites.includes(item.slug));

  if (items.length === 0) {
    return <EmptyState title="لا توجد عناصر محفوظة" description="استخدم زر الحفظ داخل الصفحات لإضافة عناصر للمفضلة." />;
  }

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((item) => (
        <Card key={item.slug}>
          <Link href={item.href} className="text-sm font-semibold text-brand-600">
            {item.title}
          </Link>
          <p className="mt-2 text-xs text-slate-500">{item.kind}</p>
        </Card>
      ))}
    </div>
  );
}
