import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Container } from '@/components/Container';
import { SearchContent } from '@/components/SearchContent';
import { SectionHeading } from '@/components/SectionHeading';

export const metadata = {
  title: 'بحث شامل',
  description: 'ابحث عبر جميع محتويات منصة SOS Law.'
};

export default function SearchPage() {
  return (
    <div className="space-y-10 pb-20">
      <Container className="pt-10 space-y-4">
        <Breadcrumbs items={[{ label: 'الرئيسية', href: '/' }, { label: 'بحث شامل' }]} />
        <SectionHeading title="البحث الشامل" subtitle="ابحث عبر جميع محتويات المنصة." />
      </Container>
      <Container>
        <SearchContent />
      </Container>
    </div>
  );
}
