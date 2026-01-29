export type Episode = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  type: string;
  seo: {
    title: string;
    description: string;
  };
  featured: boolean;
  views: number;
};

export const episodes: Episode[] = [
  {
    slug: 'startup-legal-kit',
    title: 'حزمة قانونية للشركات الناشئة',
    date: '2024-03-08',
    excerpt: 'كيف تبني أساسًا قانونيًا قويًا لشركتك الناشئة منذ اليوم الأول.',
    tags: ['شركات ناشئة', 'حوكمة'],
    type: 'حلقة',
    seo: {
      title: 'حزمة قانونية للشركات الناشئة | SOS Law',
      description: 'نصائح عملية لبناء أساس قانوني للشركات الناشئة.'
    },
    featured: true,
    views: 740
  },
  {
    slug: 'contract-negotiation',
    title: 'فن التفاوض على العقود',
    date: '2024-04-01',
    excerpt: 'خطوات عملية لإدارة المفاوضات القانونية وتحقيق أفضل الشروط.',
    tags: ['عقود', 'تفاوض'],
    type: 'حلقة',
    seo: {
      title: 'فن التفاوض على العقود | SOS Law',
      description: 'حلقة تعليمية عن مهارات التفاوض في العقود.'
    },
    featured: false,
    views: 520
  },
  {
    slug: 'dispute-resolution-strategy',
    title: 'استراتيجية حل النزاعات',
    date: '2024-02-18',
    excerpt: 'نستعرض أدوات بديلة للتقاضي لحل النزاعات بشكل أسرع وأكثر فعالية.',
    tags: ['نزاعات', 'تحكيم'],
    type: 'حلقة',
    seo: {
      title: 'استراتيجية حل النزاعات | SOS Law',
      description: 'استراتيجيات بديلة لحل النزاعات القانونية.'
    },
    featured: true,
    views: 610
  },
  {
    slug: 'privacy-playbook',
    title: 'دليل الخصوصية للشركات',
    date: '2024-05-05',
    excerpt: 'أهم السياسات والضوابط لبناء برنامج خصوصية متكامل.',
    tags: ['خصوصية', 'امتثال'],
    type: 'حلقة',
    seo: {
      title: 'دليل الخصوصية للشركات | SOS Law',
      description: 'حلقة حول بناء برنامج خصوصية متكامل للشركات.'
    },
    featured: false,
    views: 430
  },
  {
    slug: 'regulatory-radar',
    title: 'رادار التحديثات التنظيمية',
    date: '2024-01-15',
    excerpt: 'كيف تتابع التحديثات التنظيمية وتُحولها لقرارات تشغيلية.',
    tags: ['تنظيم', 'امتثال'],
    type: 'حلقة',
    seo: {
      title: 'رادار التحديثات التنظيمية | SOS Law',
      description: 'حلقة عن متابعة التحديثات التنظيمية.'
    },
    featured: false,
    views: 350
  },
  {
    slug: 'legal-ai-ethics',
    title: 'أخلاقيات الذكاء الاصطناعي القانوني',
    date: '2024-04-20',
    excerpt: 'نقاش حول الضوابط الأخلاقية لاستخدام الذكاء الاصطناعي في الخدمات القانونية.',
    tags: ['ذكاء اصطناعي', 'أخلاقيات'],
    type: 'حلقة',
    seo: {
      title: 'أخلاقيات الذكاء الاصطناعي | SOS Law',
      description: 'حلقة نقاشية حول أخلاقيات الذكاء الاصطناعي القانوني.'
    },
    featured: false,
    views: 290
  }
];
