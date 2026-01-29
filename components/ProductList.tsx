'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Badge } from '@/components/Badge';
import { Card } from '@/components/Card';
import { FilterBar } from '@/components/FilterBar';
import { SearchBar } from '@/components/SearchBar';
import { Skeleton } from '@/components/Skeleton';
import { SortControl } from '@/components/SortControl';
import { Tag } from '@/components/Tag';
import { products } from '@/lib/data/products';
import { useDebounce } from '@/lib/hooks';

const categories = ['الكل', 'تقارير جاهزة', 'كتب إلكترونية', 'باقات استشارات'];
const sortOptions = ['الأحدث', 'الأقل سعرًا', 'الأعلى سعرًا'];

export function ProductList() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('الكل');
  const [sort, setSort] = useState(sortOptions[0]);
  const debouncedSearch = useDebounce(search, 350);
  const isSearching = search !== debouncedSearch;
  const tags = Array.from(new Set(products.flatMap((item) => item.tags)));
  const [tag, setTag] = useState('الكل');

  const filtered = useMemo(() => {
    return products
      .filter((item) => (category === 'الكل' ? true : item.category === category))
      .filter((item) => (tag === 'الكل' ? true : item.tags.includes(tag)))
      .filter((item) => [item.title, item.excerpt].some((field) => field.includes(debouncedSearch)))
      .sort((a, b) => {
        if (sort === 'الأقل سعرًا') return a.price - b.price;
        if (sort === 'الأعلى سعرًا') return b.price - a.price;
        return 0;
      });
  }, [debouncedSearch, category, tag, sort]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <SearchBar value={search} onChange={setSearch} placeholder="ابحث في المنتجات" />
        <SortControl value={sort} options={sortOptions} onChange={setSort} />
      </div>
      <FilterBar label="الفئة" options={categories} value={category} onChange={setCategory} />
      <FilterBar label="الوسوم" options={['الكل', ...tags]} value={tag} onChange={setTag} />
      <div className="grid gap-4 md:grid-cols-3">
        {isSearching && [1, 2, 3].map((item) => <Skeleton key={item} className="h-40" />)}
        {!isSearching &&
          filtered.map((item) => (
            <Card key={item.slug}>
              {item.featured && <Badge>الأكثر طلبًا</Badge>}
              <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-slate-100">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.excerpt}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {item.tags.map((tagItem) => (
                  <Tag key={tagItem}>{tagItem}</Tag>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="font-semibold text-brand-600">{item.price} ر.س</span>
                <Link href={`/products/${item.slug}`} className="text-brand-600">
                  التفاصيل
                </Link>
              </div>
            </Card>
          ))}
      </div>
      <Link href="/products/orders" className="text-sm font-semibold text-brand-600">
        عرض الطلبات المحلية
      </Link>
    </div>
  );
}
