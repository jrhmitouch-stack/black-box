import Link from 'next/link';
import { Button } from '@/components/Button';
import { Container } from '@/components/Container';

export default function NotFound() {
  return (
    <Container className="py-24 text-center space-y-4">
      <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-100">الصفحة غير موجودة</h1>
      <p className="text-sm text-slate-600 dark:text-slate-300">عذرًا، الصفحة التي تبحث عنها غير متاحة.</p>
      <div className="flex justify-center">
        <Button href="/">العودة للرئيسية</Button>
      </div>
      <Link href="/search" className="text-sm text-brand-600">
        الانتقال للبحث الشامل
      </Link>
    </Container>
  );
}
