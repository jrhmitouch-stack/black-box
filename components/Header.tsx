'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Button } from './Button';
import { Drawer } from './Drawer';
import { ThemeToggle } from './ThemeToggle';

const links = [
  { href: '/', label: 'الرئيسية' },
  { href: '/services', label: 'الخدمات' },
  { href: '/publications', label: 'المنشورات' },
  { href: '/channel', label: 'القناة' },
  { href: '/products', label: 'منتجاتنا' },
  { href: '/contact', label: 'تواصل معنا' },
  { href: '/about', label: 'من نحن' }
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-lg font-bold text-brand-600">
            SOS Law
          </Link>
          <nav className="hidden items-center gap-4 text-sm font-medium text-slate-600 md:flex">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-brand-600">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" href="/search">
            بحث
          </Button>
          <Button href="/contact">اطلب خدمة</Button>
          <ThemeToggle />
        </div>
        <button
          type="button"
          className="md:hidden"
          onClick={() => setOpen(true)}
          aria-label="فتح القائمة"
        >
          ☰
        </button>
      </div>
      <Drawer open={open} onClose={() => setOpen(false)}>
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-lg font-bold text-brand-600" onClick={() => setOpen(false)}>
              SOS Law
            </Link>
            <button type="button" onClick={() => setOpen(false)} aria-label="إغلاق القائمة">
              ✕
            </button>
          </div>
          <nav className="flex flex-col gap-3 text-sm text-slate-700 dark:text-slate-200">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-2">
            <Button href="/contact">اطلب خدمة</Button>
            <Button variant="secondary" href="/search">
              بحث
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </Drawer>
    </header>
  );
}
