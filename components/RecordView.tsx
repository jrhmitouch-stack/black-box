'use client';

import { useRecentView } from '@/lib/hooks';

export function RecordView({ slug, type }: { slug: string; type: string }) {
  useRecentView(slug, type);
  return null;
}
