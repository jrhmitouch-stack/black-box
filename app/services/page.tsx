import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Card } from '@/components/Card';
import { Container } from '@/components/Container';
import { CTASection } from '@/components/CTASection';
import { FAQAccordion } from '@/components/FAQAccordion';
import { SectionHeading } from '@/components/SectionHeading';
import { services } from '@/lib/data/services';

const faqItems = [
  {
    question: 'كيف أطلب خدمة قانونية؟',
    answer: 'يمكنك تعبئة نموذج التواصل وسنعود إليك خلال يوم عمل واحد.'
  },
  {
    question: 'هل تتوفر خدمات مخصصة؟',
    answer: 'نعم، نقدم حلولًا مخصصة وفق احتياجات العميل.'
  },
  {
    question: 'هل يمكن متابعة التقدم؟',
    answer: 'نقدم تقارير متابعة دورية عبر البريد الإلكتروني.'
  }
];

export const metadata = {
  title: 'الخدمات',
  description: 'استعرض باقات وخدمات SOS Law القانونية المتخصصة.'
};

export default function ServicesPage() {
  return (
    <div className="space-y-12 pb-20">
      <Container className="pt-10">
        <Breadcrumbs items={[{ label: 'الرئيسية', href: '/' }, { label: 'الخدمات' }]} />
        <SectionHeading title="الخدمات القانونية" subtitle="حلول متخصصة لدعم أعمالك واتخاذ القرارات بثقة." />
      </Container>
      <Container className="grid gap-6 md:grid-cols-2">
        {services.map((service) => (
          <Card key={service.slug}>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{service.title}</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{service.description}</p>
            <ul className="mt-4 space-y-2 text-xs text-slate-500">
              {service.highlights.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <a
              href={`/contact?service=${service.title}`}
              className="mt-4 inline-flex text-sm font-semibold text-brand-600"
            >
              اطلب الخدمة
            </a>
          </Card>
        ))}
      </Container>
      <Container className="space-y-6">
        <SectionHeading title="أسئلة متكررة" />
        <FAQAccordion items={faqItems} />
      </Container>
      <Container>
        <CTASection title="تحتاج دعمًا قانونيًا سريعًا؟" description="فريقنا مستعد لتقديم الحلول المناسبة خلال وقت قياسي." actionLabel="ابدأ الطلب" actionHref="/contact" />
      </Container>
    </div>
  );
}
