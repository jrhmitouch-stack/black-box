import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Container } from '@/components/Container';
import { SectionHeading } from '@/components/SectionHeading';
import { renderMdx } from '@/lib/mdx';

export const metadata = {
  title: 'سياسة الخصوصية',
  description: 'اطلع على سياسة الخصوصية لمنصة SOS Law.'
};

export default function PrivacyPage() {
  return (
    <div className="space-y-8 pb-20">
      <Container className="pt-10 space-y-4">
        <Breadcrumbs
          items={[
            { label: 'الرئيسية', href: '/' },
            { label: 'سياسة الخصوصية' }
          ]}
        />
        <SectionHeading title="سياسة الخصوصية" />
      </Container>
      <Container className="prose max-w-none dark:prose-invert">
        {renderMdx('privacy', 'pages')}
      </Container>
    </div>
  );
}
