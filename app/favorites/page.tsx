import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Container } from '@/components/Container';
import { FavoritesContent } from '@/components/FavoritesContent';
import { SectionHeading } from '@/components/SectionHeading';

export const metadata = {
  title: 'المفضلة',
  description: 'العناصر التي قمت بحفظها للرجوع لاحقًا.'
};

export default function FavoritesPage() {
  return (
    <div className="space-y-10 pb-20">
      <Container className="pt-10 space-y-4">
        <Breadcrumbs items={[{ label: 'الرئيسية', href: '/' }, { label: 'المفضلة' }]} />
        <SectionHeading title="المفضلة" subtitle="العناصر التي قمت بحفظها للرجوع لاحقًا." />
      </Container>
      <Container>
        <FavoritesContent />
      </Container>
    </div>
  );
}
