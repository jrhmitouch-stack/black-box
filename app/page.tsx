import Link from 'next/link';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Container } from '@/components/Container';
import { SectionHeading } from '@/components/SectionHeading';
import { CTASection } from '@/components/CTASection';
import { RecentViewed } from '@/components/RecentViewed';
import { services } from '@/lib/data/services';
import { publications } from '@/lib/data/publications';
import { episodes } from '@/lib/data/episodes';

export default function HomePage() {
  return (
    <div className="space-y-16 pb-20">
      <section className="bg-slate-900 py-20 text-white">
        <Container className="grid gap-10 md:grid-cols-2">
          <div className="space-y-6">
            <h1 className="text-4xl font-semibold leading-tight">منصة SOS Law للمعرفة والخدمات القانونية الذكية</h1>
            <p className="text-sm text-slate-200">
              نوفر لك محتوى قانونيًا موثوقًا وخدمات احترافية وأدوات رقمية تساعدك على اتخاذ قرارات أكثر أمانًا.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="/services">استكشف الخدمات</Button>
              <Button href="/publications" variant="secondary">
                أحدث المنشورات
              </Button>
            </div>
            <div className="flex gap-6 text-xs text-slate-300">
              <span>+1200 عميل</span>
              <span>95% رضا</span>
              <span>24/7 دعم معرفي</span>
            </div>
          </div>
          <div className="grid gap-4">
            {services.slice(0, 3).map((service) => (
              <Card key={service.slug} className="bg-white/10 text-white">
                <h3 className="text-lg font-semibold">{service.title}</h3>
                <p className="mt-2 text-xs text-slate-200">{service.description}</p>
                <Link href={`/contact?service=${service.title}`} className="mt-4 inline-flex text-xs font-semibold text-brand-200">
                  طلب الخدمة →
                </Link>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <Container className="space-y-10">
        <SectionHeading title="خدمات قانونية مصممة لاحتياجاتك" subtitle="حلول متخصصة للشركات والأفراد ضمن إطار احترافي." />
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <Card key={service.slug}>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{service.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{service.description}</p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500">
                {service.highlights.map((item) => (
                  <span key={item} className="rounded-full border border-slate-200 px-3 py-1 dark:border-slate-700">
                    {item}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Container>

      <Container className="space-y-10">
        <SectionHeading title="مكتبة معرفية ثرية" subtitle="أحدث المنشورات القانونية والمقالات المتخصصة." />
        <div className="grid gap-4 md:grid-cols-3">
          {publications.slice(0, 3).map((item) => (
            <Card key={item.slug}>
              <span className="text-xs text-brand-600">{item.type}</span>
              <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-slate-100">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.excerpt}</p>
              <Link href={`/publications/${item.slug}`} className="mt-4 inline-flex text-sm font-semibold text-brand-600">
                اقرأ المزيد
              </Link>
            </Card>
          ))}
        </div>
      </Container>

      <Container className="space-y-10">
        <SectionHeading title="قناة SOS Law" subtitle="حلقات صوتية مرئية بمحتوى قانوني عملي." />
        <div className="grid gap-4 md:grid-cols-2">
          {episodes.slice(0, 2).map((episode) => (
            <Card key={episode.slug}>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{episode.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{episode.excerpt}</p>
              <Link href={`/channel/${episode.slug}`} className="mt-4 inline-flex text-sm font-semibold text-brand-600">
                تفاصيل الحلقة
              </Link>
            </Card>
          ))}
        </div>
      </Container>

      <Container>
        <RecentViewed />
      </Container>

      <Container>
        <CTASection title="ابدأ رحلتك القانونية اليوم" description="احصل على استشارة أولية مع فريق متخصص يساعدك على اتخاذ القرار الصحيح." actionLabel="تواصل معنا" actionHref="/contact" />
      </Container>
    </div>
  );
}
