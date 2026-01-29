'use client';

import { Button } from './Button';

export function Pagination({ page, total, onPageChange }: { page: number; total: number; onPageChange: (page: number) => void }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <Button variant="secondary" onClick={() => onPageChange(Math.max(1, page - 1))}>
        السابق
      </Button>
      <span className="text-sm text-slate-600 dark:text-slate-300">
        صفحة {page} من {total}
      </span>
      <Button variant="secondary" onClick={() => onPageChange(Math.min(total, page + 1))}>
        التالي
      </Button>
    </div>
  );
}
