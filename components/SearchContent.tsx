'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/Card';
import { FilterBar } from '@/components/FilterBar';
import { SearchBar } from '@/components/SearchBar';
import { episodes } from '@/lib/data/episodes';
import { products } from '@/lib/data/products';
import { publications } from '@/lib/data/publications';
import { services } from '@/lib/data/services';
import { highlightText } from '@/lib/utils';

const filters = ['الكل', 'المنشورات', 'القناة', 'المنتجات', 'الخدمات'];

export function SearchContent() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('الكل');

  const results = useMemo(() => {
    const normalized = query.trim();
    if (!normalized) return { publications: [], episodes: [], products: [], services: [] };
    return {
      publications: publications.filter((item) => [item.title, item.excerpt, item.tags.join(' ')].some((field) => field.includes(normalized))),
      episodes: episodes.filter((item) => [item.title, item.excerpt].some((field) => field.includes(normalized))),
      products: products.filter((item) => [item.title, item.excerpt].some((field) => field.includes(normalized))),
      services: services.filter((item) => [item.title, item.description].some((field) => field.includes(normalized)))
    };
  }, [query]);

  const sections = [
    { key: 'المنشورات', items: results.publications, getLink: (slug: string) => `/publications/${slug}` },
    { key: 'القناة', items: results.episodes, getLink: (slug: string) => `/channel/${slug}` },
    { key: 'المنتجات', items: results.products, getLink: (slug: string) => `/products/${slug}` },
    { key: 'الخدمات', items: results.services, getLink: () => `/services` }
  ];

  return (
    <div className="space-y-6">
      <SearchBar value={query} onChange={setQuery} placeholder="ابحث عن منشور أو منتج أو خدمة" />
      <FilterBar label="تصفية النتائج" options={filters} value={filter} onChange={setFilter} />
      <div className="space-y-6">
        {sections
          .filter((section) => filter === 'الكل' || filter === section.key)
          .map((section) => (
            <div key={section.key} className="space-y-3">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                {section.key} ({section.items.length})
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                {section.items.map((item) => (
                  <Card key={'slug' in item ? item.slug : item.title}>
                    <Link href={section.getLink('slug' in item ? item.slug : '')} className="text-sm font-semibold text-brand-600">
                      {'title' in item ? item.title : item.title}
                    </Link>
                    {'excerpt' in item && (
                      <p
                        className="mt-2 text-xs text-slate-600 dark:text-slate-300"
                        dangerouslySetInnerHTML={{ __html: highlightText(item.excerpt, query) }}
                      />
                    )}
                  </Card>
                ))}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
