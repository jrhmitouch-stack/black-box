'use client';

import { useThemePreference } from '@/lib/hooks';
import { Button } from './Button';

export function ThemeToggle() {
  const { theme, setTheme } = useThemePreference();

  return (
    <Button
      variant="ghost"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      aria-label="تبديل الوضع"
    >
      {theme === 'dark' ? 'وضع فاتح' : 'وضع داكن'}
    </Button>
  );
}
