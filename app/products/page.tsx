import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Container } from '@/components/Container';
import { ProductList } from '@/components/ProductList';
import { SectionHeading } from '@/components/SectionHeading';

export const metadata = {
  title: 'منتجاتنا',
  description: 'منتجات قانونية رقمية وتقارير جاهزة وباقات استشارات.'
};

export default function ProductsPage() {
  return (
    <div className="space-y-10 pb-20">
      <Container className="pt-10 space-y-4">
        <Breadcrumbs items={[{ label: 'الرئيسية', href: '/' }, { label: 'منتجاتنا' }]} />
        <SectionHeading title="منتجات قانونية رقمية" subtitle="تقارير جاهزة وباقات استشارات وكتب إلكترونية." />
      </Container>
      <Container>
        <ProductList />
      </Container>
    </div>
  );
}
