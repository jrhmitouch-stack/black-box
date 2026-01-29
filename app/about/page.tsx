import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Card } from '@/components/Card';
import { Container } from '@/components/Container';
import { SectionHeading } from '@/components/SectionHeading';
import { renderMdx } from '@/lib/mdx';

export const metadata = {
  title: 'من نحن',
  description: 'تعرف على رؤية ورسالة SOS Law وفريق العمل.'
};

const team = [
  { name: 'د. ريم الحسيني', role: 'مديرة الشؤون القانونية' },
  { name: 'م. خالد السلمان', role: 'مستشار الامتثال' },
  { name: 'أ. ليلى العتيبي', role: 'قائدة المحتوى القانوني' },
  { name: 'أ. محمد الزهراني', role: 'مستشار التقاضي' }
];

const timeline = [
  { year: '2019', event: 'إطلاق المبادرة القانونية الأولى.' },
  { year: '2021', event: 'تطوير مكتبة المحتوى والتقارير الذكية.' },
  { year: '2023', event: 'إطلاق برامج الامتثال وحزم الاستشارات.' },
  { year: '2024', event: 'إطلاق منصة SOS Law المتكاملة.' }
];

export default function AboutPage() {
  return (
    <div className="space-y-12 pb-20">
      <Container className="pt-10 space-y-4">
        <Breadcrumbs items={[{ label: 'الرئيسية', href: '/' }, { label: 'من نحن' }]} />
        <SectionHeading title="من نحن" subtitle="رحلة SOS Law لبناء منصة قانونية عربية موثوقة." />
      </Container>
      <Container className="prose max-w-none dark:prose-invert">
        {renderMdx('about', 'pages')}
      </Container>
      <Container className="grid gap-6 md:grid-cols-3">
        {['سنوات خبرة +12', 'مشروع قانوني +320', 'عملاء راضون 95%'].map((metric) => (
          <Card key={metric}>
            <p className="text-lg font-semibold text-brand-600">{metric}</p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              مؤشرات ثقة تعكس التزامنا بالجودة والمعايير المهنية.
            </p>
          </Card>
        ))}
      </Container>
      <Container className="space-y-4">
        <SectionHeading title="المسار الزمني" />
        <div className="grid gap-4 md:grid-cols-2">
          {timeline.map((item) => (
            <Card key={item.year}>
              <p className="text-sm font-semibold text-brand-600">{item.year}</p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.event}</p>
            </Card>
          ))}
        </div>
      </Container>
      <Container className="space-y-4">
        <SectionHeading title="فريقنا" />
        <div className="grid gap-4 md:grid-cols-2">
          {team.map((member) => (
            <Card key={member.name}>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{member.name}</p>
              <p className="text-xs text-slate-500">{member.role}</p>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}
