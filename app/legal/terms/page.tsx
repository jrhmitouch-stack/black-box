import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Container } from '@/components/Container';
import { SectionHeading } from '@/components/SectionHeading';
import { renderMdx } from '@/lib/mdx';

export const metadata = {
  title: 'الشروط والأحكام',
  description: 'شروط وأحكام استخدام منصة SOS Law.'
};

export default function TermsPage() {
  return (
    <div className="space-y-8 pb-20">
      <Container className="pt-10 space-y-4">
        <Breadcrumbs
          items={[
            { label: 'الرئيسية', href: '/' },
            { label: 'الشروط والأحكام' }
          ]}
        />
        <SectionHeading title="الشروط والأحكام" />
      </Container>
      <Container className="prose max-w-none dark:prose-invert">
        {renderMdx('terms', 'pages')}
      </Container>
    </div>
  );
}
