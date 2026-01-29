'use client';

import { useFavorites } from '@/lib/hooks';
import { Button } from './Button';

export function FavoriteButton({ slug }: { slug: string }) {
  const { favorites, toggleFavorite } = useFavorites();
  const isFavorite = favorites.includes(slug);

  return (
    <Button variant="secondary" onClick={() => toggleFavorite(slug)}>
      {isFavorite ? 'إزالة من المفضلة' : 'حفظ في المفضلة'}
    </Button>
  );
}
