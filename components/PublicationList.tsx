'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Badge } from '@/components/Badge';
import { Card } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';
import { FilterBar } from '@/components/FilterBar';
import { Pagination } from '@/components/Pagination';
import { SearchBar } from '@/components/SearchBar';
import { Skeleton } from '@/components/Skeleton';
import { SortControl } from '@/components/SortControl';
import { Tag } from '@/components/Tag';
import { publications } from '@/lib/data/publications';
import { useDebounce } from '@/lib/hooks';
import { formatDate } from '@/lib/utils';

const typeOptions = ['الكل', 'قوانين', 'كتب', 'اجتهادات قضائية', 'مقالات'];
const sortOptions = ['الأحدث', 'الأقدم', 'الأكثر قراءة', 'الأبجدية'];

export function PublicationList() {
  const [search, setSearch] = useState('');
  const [type, setType] = useState('الكل');
  const [sort, setSort] = useState(sortOptions[0]);
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebounce(search, 350);
  const isSearching = search !== debouncedSearch;

  const tags = Array.from(new Set(publications.flatMap((item) => item.tags)));
  const [tag, setTag] = useState('الكل');

  const filtered = useMemo(() => {
    return publications
      .filter((item) => (type === 'الكل' ? true : item.type === type))
      .filter((item) => (tag === 'الكل' ? true : item.tags.includes(tag)))
      .filter((item) =>
        [item.title, item.excerpt, item.tags.join(' ')].some((field) => field.includes(debouncedSearch))
      )
      .sort((a, b) => {
        if (sort === 'الأحدث') return new Date(b.date).getTime() - new Date(a.date).getTime();
        if (sort === 'الأقدم') return new Date(a.date).getTime() - new Date(b.date).getTime();
        if (sort === 'الأكثر قراءة') return b.views - a.views;
        return a.title.localeCompare(b.title, 'ar');
      });
  }, [debouncedSearch, type, tag, sort]);

  const pageSize = 4;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_280px]">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SearchBar value={search} onChange={setSearch} placeholder="ابحث في المنشورات" />
          <SortControl value={sort} options={sortOptions} onChange={setSort} />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {isSearching && [1, 2, 3, 4].map((item) => <Skeleton key={item} className="h-44" />)}
          {paginated.length === 0 && (
            <EmptyState title="لا توجد نتائج" description="جرّب تغيير كلمات البحث أو الفلاتر." />
          )}
          {!isSearching &&
            paginated.map((item) => (
              <Card key={item.slug}>
                {item.featured && <Badge>مميز</Badge>}
                <p className="mt-2 text-xs text-brand-600">{item.type}</p>
                <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-slate-100">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.excerpt}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.tags.map((tagItem) => (
                    <Tag key={tagItem}>{tagItem}</Tag>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                  <span>{formatDate(item.date)}</span>
                  <Link href={`/publications/${item.slug}`} className="text-brand-600">
                    التفاصيل
                  </Link>
                </div>
              </Card>
            ))}
        </div>
        <Pagination page={page} total={totalPages} onPageChange={setPage} />
      </div>
      <aside className="space-y-6">
        <FilterBar
          label="تصفية حسب النوع"
          options={typeOptions}
          value={type}
          onChange={(value) => {
            setType(value);
            setPage(1);
          }}
        />
        <FilterBar
          label="الكلمات المفتاحية"
          options={['الكل', ...tags]}
          value={tag}
          onChange={(value) => {
            setTag(value);
            setPage(1);
          }}
        />
      </aside>
    </div>
  );
}
