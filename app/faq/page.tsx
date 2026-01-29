import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Container } from '@/components/Container';
import { FaqContent } from '@/components/FaqContent';
import { SectionHeading } from '@/components/SectionHeading';

export const metadata = {
  title: 'الأسئلة الشائعة',
  description: 'إجابات SOS Law على أكثر الأسئلة تكرارًا.'
};

export default function FAQPage() {
  return (
    <div className="space-y-10 pb-20">
      <Container className="pt-10 space-y-4">
        <Breadcrumbs items={[{ label: 'الرئيسية', href: '/' }, { label: 'الأسئلة الشائعة' }]} />
        <SectionHeading title="الأسئلة الشائعة" subtitle="إجابات على أكثر الأسئلة تكرارًا." />
      </Container>
      <Container>
        <FaqContent />
      </Container>
    </div>
  );
}
