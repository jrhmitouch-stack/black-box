export type PublicationType = 'قوانين' | 'كتب' | 'اجتهادات قضائية' | 'مقالات';

export type Publication = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  type: PublicationType;
  seo: {
    title: string;
    description: string;
  };
  featured: boolean;
  views: number;
  cover?: string;
};

export const publications: Publication[] = [
  {
    slug: 'digital-evidence-law',
    title: 'قانون الإثبات الرقمي وأثره على المنازعات التجارية',
    date: '2024-02-12',
    excerpt:
      'تحليل معمق لإطار الإثبات الرقمي في الأنظمة الحديثة وكيفية توظيفه لتقليل النزاعات التجارية.',
    tags: ['الإثبات', 'التقاضي', 'التجارة الإلكترونية'],
    type: 'قوانين',
    seo: {
      title: 'قانون الإثبات الرقمي | SOS Law',
      description: 'قراءة متخصصة في قانون الإثبات الرقمي وتطبيقاته على النزاعات التجارية.'
    },
    featured: true,
    views: 1240
  },
  {
    slug: 'corporate-governance-guide',
    title: 'دليل الحوكمة للشركات الناشئة',
    date: '2024-01-28',
    excerpt: 'خارطة طريق للحوكمة الرشيدة توازن بين الامتثال والمرونة في بيئة الأعمال.',
    tags: ['حوكمة', 'شركات ناشئة'],
    type: 'كتب',
    seo: {
      title: 'دليل الحوكمة للشركات | SOS Law',
      description: 'دليل عملي لتأسيس حوكمة فعّالة للشركات الناشئة.'
    },
    featured: true,
    views: 980
  },
  {
    slug: 'labor-dispute-insights',
    title: 'اتجاهات حديثة في تسوية نزاعات العمل',
    date: '2024-03-05',
    excerpt: 'نستعرض أبرز التوجهات القضائية في معالجة نزاعات العمل وحقوق الموظف.',
    tags: ['قانون العمل', 'نزاعات', 'موارد بشرية'],
    type: 'اجتهادات قضائية',
    seo: {
      title: 'اتجاهات نزاعات العمل | SOS Law',
      description: 'تحليل قضائي لتوجهات تسوية نزاعات العمل.'
    },
    featured: false,
    views: 760
  },
  {
    slug: 'data-privacy-readiness',
    title: 'جاهزية المؤسسات للامتثال لحماية البيانات',
    date: '2024-04-10',
    excerpt: 'أداة تشخيصية تساعد على تقييم جاهزية المؤسسات للامتثال للوائح حماية البيانات.',
    tags: ['خصوصية', 'امتثال'],
    type: 'مقالات',
    seo: {
      title: 'جاهزية حماية البيانات | SOS Law',
      description: 'خطوات عملية لقياس جاهزية الامتثال لحماية البيانات.'
    },
    featured: false,
    views: 640
  },
  {
    slug: 'contract-risk-matrix',
    title: 'مصفوفة مخاطر العقود',
    date: '2024-02-01',
    excerpt: 'نموذج متكامل لتحديد مخاطر العقود وتصنيفها قبل توقيع الاتفاقيات.',
    tags: ['عقود', 'مخاطر'],
    type: 'مقالات',
    seo: {
      title: 'مصفوفة مخاطر العقود | SOS Law',
      description: 'منهجية لإدارة مخاطر العقود قبل التوقيع.'
    },
    featured: false,
    views: 520
  },
  {
    slug: 'international-arbitration-notes',
    title: 'ملخصات في التحكيم التجاري الدولي',
    date: '2023-12-15',
    excerpt: 'أهم القواعد والإجراءات الحديثة في التحكيم التجاري الدولي.',
    tags: ['تحكيم', 'دولي'],
    type: 'كتب',
    seo: {
      title: 'ملخصات التحكيم الدولي | SOS Law',
      description: 'ملخص عملي في التحكيم التجاري الدولي.'
    },
    featured: false,
    views: 890
  },
  {
    slug: 'judicial-analytics-2024',
    title: 'تحليلات قضائية لعام 2024',
    date: '2024-05-02',
    excerpt: 'قراءة تحليلية لأبرز الأحكام وتأثيرها على بيئة الأعمال.',
    tags: ['تحليلات', 'أحكام'],
    type: 'اجتهادات قضائية',
    seo: {
      title: 'تحليلات قضائية 2024 | SOS Law',
      description: 'تحليل لأحكام مهمة لعام 2024.'
    },
    featured: true,
    views: 1500
  },
  {
    slug: 'regulatory-updates-brief',
    title: 'إحاطة بالتحديثات التنظيمية',
    date: '2024-03-22',
    excerpt: 'رصد لأبرز التحديثات التنظيمية المؤثرة على القطاعات الحيوية.',
    tags: ['تنظيم', 'امتثال'],
    type: 'قوانين',
    seo: {
      title: 'إحاطة بالتحديثات التنظيمية | SOS Law',
      description: 'تقرير موجز عن التحديثات التنظيمية.'
    },
    featured: false,
    views: 430
  }
];
