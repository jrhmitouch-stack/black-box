import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ChannelList } from '@/components/ChannelList';
import { Container } from '@/components/Container';
import { SectionHeading } from '@/components/SectionHeading';

export const metadata = {
  title: 'القناة',
  description: 'حلقات SOS Law الصوتية والمرئية بالمحتوى القانوني.'
};

export default function ChannelPage() {
  return (
    <div className="space-y-10 pb-20">
      <Container className="pt-10 space-y-4">
        <Breadcrumbs items={[{ label: 'الرئيسية', href: '/' }, { label: 'القناة' }]} />
        <SectionHeading title="قناة SOS Law" subtitle="حلقات معرفية متخصصة في القضايا القانونية الحديثة." />
      </Container>
      <Container>
        <ChannelList />
      </Container>
    </div>
  );
}
