'use client';

import { Button } from '@/components/Button';
import { Container } from '@/components/Container';

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <Container className="py-24 text-center space-y-4">
          <h1 className="text-2xl font-semibold text-slate-900">حدث خطأ غير متوقع</h1>
          <p className="text-sm text-slate-600">يرجى المحاولة مرة أخرى أو العودة للرئيسية.</p>
          <div className="flex justify-center gap-2">
            <Button onClick={() => reset()}>إعادة المحاولة</Button>
            <Button variant="secondary" href="/">
              العودة للرئيسية
            </Button>
          </div>
        </Container>
      </body>
    </html>
  );
}
