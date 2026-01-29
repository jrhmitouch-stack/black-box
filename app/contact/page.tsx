import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Card } from '@/components/Card';
import { ContactForm } from '@/components/ContactForm';
import { Container } from '@/components/Container';
import { SectionHeading } from '@/components/SectionHeading';
import { siteConfig } from '@/lib/data/site';

export const metadata = {
  title: 'تواصل معنا',
  description: 'تواصل مع فريق SOS Law واطلب خدمة قانونية متخصصة.'
};

export default function ContactPage() {
  return (
    <div className="space-y-10 pb-20">
      <Container className="pt-10 space-y-4">
        <Breadcrumbs items={[{ label: 'الرئيسية', href: '/' }, { label: 'تواصل معنا' }]} />
        <SectionHeading title="تواصل معنا" subtitle="نستمع لاحتياجك ونرد خلال يوم عمل واحد." />
      </Container>
      <Container className="grid gap-6 md:grid-cols-[1fr_360px]">
        <Card>
          <ContactForm />
        </Card>
        <div className="space-y-4">
          <Card>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">معلومات التواصل</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li>البريد: {siteConfig.contact.email}</li>
              <li>الهاتف: {siteConfig.contact.phone}</li>
              <li>العنوان: {siteConfig.contact.address}</li>
              <li>ساعات العمل: {siteConfig.contact.hours}</li>
            </ul>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">موقعنا</h3>
            <div className="mt-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900">
              خريطة تفاعلية ستظهر هنا (عنصر بديل بدون خدمات خارجية).
            </div>
          </Card>
        </div>
      </Container>
    </div>
  );
}
