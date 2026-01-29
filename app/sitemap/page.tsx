import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Card } from '@/components/Card';
import { Container } from '@/components/Container';
import { SectionHeading } from '@/components/SectionHeading';
import { episodes } from '@/lib/data/episodes';
import { products } from '@/lib/data/products';
import { publications } from '@/lib/data/publications';

const staticLinks = [
  { href: '/', label: 'الرئيسية' },
  { href: '/services', label: 'الخدمات' },
  { href: '/publications', label: 'المنشورات' },
  { href: '/channel', label: 'القناة' },
  { href: '/products', label: 'منتجاتنا' },
  { href: '/contact', label: 'تواصل معنا' },
  { href: '/about', label: 'من نحن' },
  { href: '/faq', label: 'الأسئلة الشائعة' },
  { href: '/search', label: 'بحث شامل' },
  { href: '/favorites', label: 'المفضلة' }
];

export const metadata = {
  title: 'خريطة الموقع',
  description: 'خريطة الموقع للمستخدمين في منصة SOS Law.'
};

export default function SitemapPage() {
  return (
    <div className="space-y-10 pb-20">
      <Container className="pt-10 space-y-4">
        <Breadcrumbs items={[{ label: 'الرئيسية', href: '/' }, { label: 'خريطة الموقع' }]} />
        <SectionHeading title="خريطة الموقع" subtitle="تصفح جميع الصفحات والمحتوى بسهولة." />
      </Container>
      <Container className="grid gap-6 md:grid-cols-2">
        <Card>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">الروابط الرئيسية</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            {staticLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">المنشورات</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            {publications.map((item) => (
              <li key={item.slug}>
                <Link href={`/publications/${item.slug}`}>{item.title}</Link>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">القناة</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            {episodes.map((item) => (
              <li key={item.slug}>
                <Link href={`/channel/${item.slug}`}>{item.title}</Link>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">المنتجات</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            {products.map((item) => (
              <li key={item.slug}>
                <Link href={`/products/${item.slug}`}>{item.title}</Link>
              </li>
            ))}
          </ul>
        </Card>
      </Container>
    </div>
  );
}
