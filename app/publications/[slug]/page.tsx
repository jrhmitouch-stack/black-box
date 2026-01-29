import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Container } from '@/components/Container';
import { ReadingProgress } from '@/components/ReadingProgress';
import { ShareBar } from '@/components/ShareBar';
import { TableOfContents } from '@/components/TableOfContents';
import { Tag } from '@/components/Tag';
import { FavoriteButton } from '@/components/FavoriteButton';
import { publications } from '@/lib/data/publications';
import { siteConfig } from '@/lib/data/site';
import { getMdxContent, listMdxSlugs, renderMdx } from '@/lib/mdx';
import { formatDate, getReadingTime, getTableOfContents } from '@/lib/utils';
import { Card } from '@/components/Card';
import Link from 'next/link';
import { RecordView } from '@/components/RecordView';

export async function generateStaticParams() {
  return listMdxSlugs('publications').map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const publication = publications.find((item) => item.slug === params.slug);
  if (!publication) return {};
  return {
    title: publication.seo.title,
    description: publication.seo.description,
    alternates: { canonical: `${siteConfig.baseUrl}/publications/${publication.slug}` }
  };
}

export default function PublicationDetailPage({ params }: { params: { slug: string } }) {
  const publication = publications.find((item) => item.slug === params.slug);
  if (!publication) return notFound();

  const source = getMdxContent(publication.slug, 'publications');
  const readingTime = getReadingTime(source);
  const toc = getTableOfContents(source);
  const related = publications
    .filter(
      (item) =>
        item.slug !== publication.slug &&
        (item.type === publication.type || item.tags.some((tag) => publication.tags.includes(tag)))
    )
    .slice(0, 3);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: publication.title,
    datePublished: publication.date,
    author: {
      '@type': 'Organization',
      name: siteConfig.name
    }
  };

  return (
    <div className="space-y-10 pb-20">
      <ReadingProgress />
      <RecordView slug={publication.slug} type="publication" />
      <Container className="pt-10 space-y-4">
        <Breadcrumbs
          items={[
            { label: 'الرئيسية', href: '/' },
            { label: 'المنشورات', href: '/publications' },
            { label: publication.title }
          ]}
        />
        <div className="space-y-2">
          <p className="text-xs text-brand-600">{publication.type}</p>
          <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-100">{publication.title}</h1>
          <div className="flex flex-wrap gap-4 text-xs text-slate-500">
            <span>{formatDate(publication.date)}</span>
            <span>{readingTime}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <FavoriteButton slug={publication.slug} />
            {publication.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        </div>
      </Container>
      <Container className="grid gap-8 lg:grid-cols-[1fr_280px]">
        <article className="prose max-w-none dark:prose-invert">
          {renderMdx(publication.slug, 'publications')}
        </article>
        <aside className="space-y-4">
          <TableOfContents items={toc} />
          <ShareBar url={`${siteConfig.baseUrl}/publications/${publication.slug}`} />
        </aside>
      </Container>
      <Container className="space-y-4">
        <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">محتوى مرتبط</h3>
        <div className="grid gap-4 md:grid-cols-3">
          {related.map((item) => (
            <Card key={item.slug}>
              <Link href={`/publications/${item.slug}`} className="text-sm font-semibold text-brand-600">
                {item.title}
              </Link>
              <p className="mt-2 text-xs text-slate-500">{item.excerpt}</p>
            </Card>
          ))}
        </div>
      </Container>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
    </div>
  );
}
