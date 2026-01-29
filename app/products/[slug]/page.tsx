import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Card } from '@/components/Card';
import { Container } from '@/components/Container';
import { FAQAccordion } from '@/components/FAQAccordion';
import { OrderForm } from '@/components/OrderForm';
import { Tag } from '@/components/Tag';
import { FavoriteButton } from '@/components/FavoriteButton';
import { products } from '@/lib/data/products';
import { siteConfig } from '@/lib/data/site';
import { RecordView } from '@/components/RecordView';

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const product = products.find((item) => item.slug === params.slug);
  if (!product) return {};
  return {
    title: product.seo.title,
    description: product.seo.description,
    alternates: { canonical: `${siteConfig.baseUrl}/products/${product.slug}` }
  };
}

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = products.find((item) => item.slug === params.slug);
  if (!product) return notFound();

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'SAR'
    }
  };

  return (
    <div className="space-y-12 pb-20">
      <RecordView slug={product.slug} type="product" />
      <Container className="pt-10 space-y-4">
        <Breadcrumbs
          items={[
            { label: 'الرئيسية', href: '/' },
            { label: 'منتجاتنا', href: '/products' },
            { label: product.title }
          ]}
        />
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-100">{product.title}</h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">{product.description}</p>
          <div className="flex flex-wrap gap-2">
            <FavoriteButton slug={product.slug} />
            {product.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        </div>
      </Container>
      <Container className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <Card>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">ماذا تشمل الباقة؟</h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {product.includes.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </Card>
          <Card>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">الأسئلة الشائعة</h2>
            <div className="mt-4">
              <FAQAccordion items={product.faqs} />
            </div>
          </Card>
        </div>
        <Card>
          <div className="space-y-2">
            <p className="text-sm text-slate-500">السعر</p>
            <p className="text-2xl font-semibold text-brand-600">{product.price} ر.س</p>
          </div>
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">اطلب الآن</h3>
            <OrderForm product={product.title} />
          </div>
        </Card>
      </Container>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
    </div>
  );
}
