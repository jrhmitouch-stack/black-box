import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Container } from '@/components/Container';
import { PublicationList } from '@/components/PublicationList';
import { SectionHeading } from '@/components/SectionHeading';

export const metadata = {
  title: 'المنشورات',
  description: 'مكتبة SOS Law للمقالات والكتب والقوانين والاجتهادات القضائية.'
};

export default function PublicationsPage() {
  return (
    <div className="space-y-10 pb-20">
      <Container className="pt-10 space-y-4">
        <Breadcrumbs items={[{ label: 'الرئيسية', href: '/' }, { label: 'المنشورات' }]} />
        <SectionHeading title="المنشورات القانونية" subtitle="مكتبة معرفية قابلة للبحث والتصفية." />
      </Container>
      <Container>
        <PublicationList />
      </Container>
    </div>
  );
}
