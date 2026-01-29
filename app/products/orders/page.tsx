import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Container } from '@/components/Container';
import { OrdersContent } from '@/components/OrdersContent';
import { SectionHeading } from '@/components/SectionHeading';

export const metadata = {
  title: 'طلبات المنتجات',
  description: 'الطلبات المخزنة محليًا على جهازك.'
};

export default function OrdersPage() {
  return (
    <div className="space-y-8 pb-20">
      <Container className="pt-10 space-y-4">
        <Breadcrumbs
          items={[
            { label: 'الرئيسية', href: '/' },
            { label: 'منتجاتنا', href: '/products' },
            { label: 'الطلبات' }
          ]}
        />
        <SectionHeading title="طلبات المنتجات" subtitle="بيانات محلية على جهازك فقط." />
      </Container>
      <Container>
        <OrdersContent />
      </Container>
    </div>
  );
}
