'use client';

import { useState } from 'react';
import { FAQAccordion } from '@/components/FAQAccordion';
import { FilterBar } from '@/components/FilterBar';

const categories = ['الخدمات', 'المنشورات', 'المنتجات', 'الخصوصية'];
const faqs = [
  { category: 'الخدمات', question: 'هل تتوفر استشارة أولية؟', answer: 'نعم، نوفر جلسة أولية لتحديد الاحتياج.' },
  { category: 'الخدمات', question: 'كم يستغرق تنفيذ الخدمة؟', answer: 'يعتمد على نطاق العمل ويتم تحديده بعد التقييم.' },
  { category: 'الخدمات', question: 'هل يمكن تعديل نطاق الخدمة؟', answer: 'نعم، يمكن تحديث النطاق باتفاق الطرفين.' },
  { category: 'المنشورات', question: 'هل يتم تحديث المحتوى باستمرار؟', answer: 'نعم، نضيف منشورات وتقارير جديدة بشكل دوري.' },
  { category: 'المنشورات', question: 'هل يمكن تحميل المنشورات؟', answer: 'يمكن حفظ الروابط أو طباعة النسخ.' },
  { category: 'المنشورات', question: 'ما مصادر المحتوى؟', answer: 'يعتمد على خبراء قانونيين ومراجع موثوقة.' },
  { category: 'المنتجات', question: 'كيف يتم استلام المنتج؟', answer: 'بعد الطلب ستصلك التعليمات عبر البريد.' },
  { category: 'المنتجات', question: 'هل توجد ضمانات؟', answer: 'نقدم دعمًا لضمان ملاءمة المنتج للاستخدام.' },
  { category: 'المنتجات', question: 'هل يمكن تخصيص المنتج؟', answer: 'نعم، بعض المنتجات قابلة للتخصيص حسب الطلب.' },
  { category: 'الخصوصية', question: 'كيف تحفظ بياناتي؟', answer: 'نخزن البيانات محليًا على جهازك فقط.' },
  { category: 'الخصوصية', question: 'هل تشاركون البيانات؟', answer: 'لا نقوم بمشاركة بياناتك مع أطراف خارجية.' },
  { category: 'الخصوصية', question: 'كيف يمكن حذف بياناتي؟', answer: 'يمكن حذف البيانات عبر متصفحك أو التواصل معنا.' }
];

export function FaqContent() {
  const [category, setCategory] = useState(categories[0]);

  const items = faqs.filter((item) => item.category === category);

  return (
    <div className="space-y-6">
      <FilterBar label="الفئة" options={categories} value={category} onChange={setCategory} />
      <FAQAccordion items={items.map(({ question, answer }) => ({ question, answer }))} />
    </div>
  );
}
