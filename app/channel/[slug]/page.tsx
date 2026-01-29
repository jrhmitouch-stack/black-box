import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Card } from '@/components/Card';
import { Container } from '@/components/Container';
import { ReadingProgress } from '@/components/ReadingProgress';
import { ShareBar } from '@/components/ShareBar';
import { TableOfContents } from '@/components/TableOfContents';
import { Tag } from '@/components/Tag';
import { FavoriteButton } from '@/components/FavoriteButton';
import { RecordView } from '@/components/RecordView';
import { episodes } from '@/lib/data/episodes';
import { siteConfig } from '@/lib/data/site';
import { getMdxContent, listMdxSlugs, renderMdx } from '@/lib/mdx';
import { formatDate, getReadingTime, getTableOfContents } from '@/lib/utils';

export async function generateStaticParams() {
  return listMdxSlugs('channel').map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const episode = episodes.find((item) => item.slug === params.slug);
  if (!episode) return {};
  return {
    title: episode.seo.title,
    description: episode.seo.description,
    alternates: { canonical: `${siteConfig.baseUrl}/channel/${episode.slug}` }
  };
}

export default function EpisodeDetailPage({ params }: { params: { slug: string } }) {
  const episode = episodes.find((item) => item.slug === params.slug);
  if (!episode) return notFound();

  const source = getMdxContent(episode.slug, 'channel');
  const readingTime = getReadingTime(source);
  const toc = getTableOfContents(source);
  const related = episodes.filter((item) => item.slug !== episode.slug && item.tags.some((tag) => episode.tags.includes(tag))).slice(0, 3);

  return (
    <div className="space-y-10 pb-20">
      <ReadingProgress />
      <RecordView slug={episode.slug} type="episode" />
      <Container className="pt-10 space-y-4">
        <Breadcrumbs
          items={[
            { label: 'الرئيسية', href: '/' },
            { label: 'القناة', href: '/channel' },
            { label: episode.title }
          ]}
        />
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-100">{episode.title}</h1>
          <div className="flex flex-wrap gap-4 text-xs text-slate-500">
            <span>{formatDate(episode.date)}</span>
            <span>{readingTime}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <FavoriteButton slug={episode.slug} />
            {episode.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        </div>
      </Container>
      <Container className="grid gap-8 lg:grid-cols-[1fr_280px]">
        <article className="prose max-w-none dark:prose-invert">
          <div className="mb-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            فيديو تعريفي قادم قريبًا (عنصر بديل).
          </div>
          {renderMdx(episode.slug, 'channel')}
        </article>
        <aside className="space-y-4">
          <TableOfContents items={toc} />
          <ShareBar url={`${siteConfig.baseUrl}/channel/${episode.slug}`} />
        </aside>
      </Container>
      <Container className="space-y-4">
        <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">حلقات مرتبطة</h3>
        <div className="grid gap-4 md:grid-cols-3">
          {related.map((item) => (
            <Card key={item.slug}>
              <Link href={`/channel/${item.slug}`} className="text-sm font-semibold text-brand-600">
                {item.title}
              </Link>
              <p className="mt-2 text-xs text-slate-500">{item.excerpt}</p>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}
