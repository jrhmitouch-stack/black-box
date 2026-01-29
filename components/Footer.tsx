'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Button } from './Button';
import { Input } from './Input';
import { useToast } from '@/lib/hooks';
import { Toast } from './Toast';

export function Footer() {
  const [email, setEmail] = useState('');
  const toast = useToast();

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setEmail('');
    toast.push('تم تسجيل بريدك بنجاح.');
  };

  return (
    <footer className="border-t border-slate-200 bg-white py-12 dark:border-slate-800 dark:bg-slate-950">
      <Toast messages={toast.messages} />
      <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-4">
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">SOS Law</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            منصة قانونية عربية متكاملة تقدم المعرفة والخدمات بثقة واحترافية.
          </p>
        </div>
        <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
          <p className="font-semibold text-slate-900 dark:text-slate-100">روابط سريعة</p>
          <Link href="/services">الخدمات</Link>
          <Link href="/publications">المنشورات</Link>
          <Link href="/products">منتجاتنا</Link>
          <Link href="/faq">الأسئلة الشائعة</Link>
        </div>
        <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
          <p className="font-semibold text-slate-900 dark:text-slate-100">تواصل اجتماعي</p>
          <span>LinkedIn</span>
          <span>Twitter</span>
          <span>WhatsApp</span>
        </div>
        <div className="space-y-3">
          <p className="font-semibold text-slate-900 dark:text-slate-100">النشرة البريدية</p>
          <form className="flex gap-2" onSubmit={onSubmit}>
            <Input
              type="email"
              required
              placeholder="بريدك الإلكتروني"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <Button type="submit">اشترك</Button>
          </form>
          <div className="flex gap-4 text-xs text-slate-500">
            <Link href="/legal/privacy">سياسة الخصوصية</Link>
            <Link href="/legal/terms">الشروط والأحكام</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
