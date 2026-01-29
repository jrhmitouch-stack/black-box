'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Badge } from '@/components/Badge';
import { Card } from '@/components/Card';
import { FilterBar } from '@/components/FilterBar';
import { SearchBar } from '@/components/SearchBar';
import { episodes } from '@/lib/data/episodes';

export function ChannelList() {
  const [search, setSearch] = useState('');
  const tags = Array.from(new Set(episodes.flatMap((item) => item.tags)));
  const [tag, setTag] = useState('الكل');

  const filtered = useMemo(() => {
    return episodes
      .filter((item) => (tag === 'الكل' ? true : item.tags.includes(tag)))
      .filter((item) => [item.title, item.excerpt].some((field) => field.includes(search)));
  }, [search, tag]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <SearchBar value={search} onChange={setSearch} placeholder="ابحث في الحلقات" />
      </div>
      <FilterBar label="التصنيف" options={['الكل', ...tags]} value={tag} onChange={setTag} />
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((episode) => (
          <Card key={episode.slug}>
            {episode.featured && <Badge>مميز</Badge>}
            <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-slate-100">{episode.title}</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{episode.excerpt}</p>
            <Link href={`/channel/${episode.slug}`} className="mt-4 inline-flex text-sm font-semibold text-brand-600">
              تفاصيل الحلقة
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
