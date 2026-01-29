export type ProductCategory = 'تقارير جاهزة' | 'كتب إلكترونية' | 'باقات استشارات';

export type Product = {
  slug: string;
  title: string;
  price: number;
  category: ProductCategory;
  excerpt: string;
  description: string;
  tags: string[];
  includes: string[];
  faqs: { question: string; answer: string }[];
  seo: {
    title: string;
    description: string;
  };
  featured: boolean;
};

export const products: Product[] = [
  {
    slug: 'compliance-report',
    title: 'تقرير جاهزية الامتثال',
    price: 950,
    category: 'تقارير جاهزة',
    excerpt: 'تقرير شامل لتقييم الامتثال المؤسسي للسياسات واللوائح.',
    description: 'تقرير احترافي يتضمن مؤشرات الامتثال وخطة تحسين فورية.',
    tags: ['امتثال', 'تقييم'],
    includes: ['تحليل فجوات', 'مؤشرات أداء', 'خارطة طريق تحسين'],
    faqs: [
      {
        question: 'هل التقرير قابل للتخصيص؟',
        answer: 'نعم، يمكن إضافة مؤشرات خاصة حسب طبيعة النشاط.'
      }
    ],
    seo: {
      title: 'تقرير جاهزية الامتثال | SOS Law',
      description: 'تقرير جاهز لتقييم الامتثال المؤسسي.'
    },
    featured: true
  },
  {
    slug: 'employment-contract-pack',
    title: 'حزمة عقود العمل',
    price: 480,
    category: 'كتب إلكترونية',
    excerpt: 'قوالب عقود عمل احترافية مع شروحات لبنود الحماية.',
    description: 'ملفات جاهزة قابلة للاستخدام مع إرشادات تطبيقية.',
    tags: ['عقود', 'موارد بشرية'],
    includes: ['نماذج عربية وإنجليزية', 'مصفوفة مخاطر', 'دليل الاستخدام'],
    faqs: [
      {
        question: 'هل تشمل الحزمة عقود بدوام جزئي؟',
        answer: 'نعم، تتضمن الحزمة نماذج بدوام جزئي ومرن.'
      }
    ],
    seo: {
      title: 'حزمة عقود العمل | SOS Law',
      description: 'قوالب جاهزة لعقود العمل مع شروحات.'
    },
    featured: false
  },
  {
    slug: 'privacy-policy-kit',
    title: 'حزمة سياسات الخصوصية',
    price: 620,
    category: 'كتب إلكترونية',
    excerpt: 'وثائق سياسات الخصوصية والاحتفاظ بالبيانات وفق أفضل الممارسات.',
    description: 'حزمة شاملة لصياغة سياسة خصوصية وإجراءات البيانات.',
    tags: ['خصوصية', 'بيانات'],
    includes: ['سياسة خصوصية', 'سياسة احتفاظ', 'دليل توعية'],
    faqs: [
      {
        question: 'هل الحزمة متوافقة مع اللوائح السعودية؟',
        answer: 'نعم، تمت مواءمتها مع المتطلبات المحلية.'
      }
    ],
    seo: {
      title: 'حزمة سياسات الخصوصية | SOS Law',
      description: 'وثائق خصوصية جاهزة ومتوافقة.'
    },
    featured: true
  },
  {
    slug: 'litigation-strategy-pack',
    title: 'باقة استراتيجية التقاضي',
    price: 1500,
    category: 'باقات استشارات',
    excerpt: 'جلسات استشارية لإعداد استراتيجية تقاضي متكاملة.',
    description: 'باقة تتضمن تحليل القضية وخيارات الحل والتقارير.',
    tags: ['تقاضي', 'استشارات'],
    includes: ['جلسات استراتيجية', 'تحليل المخاطر', 'توصيات إجرائية'],
    faqs: [
      {
        question: 'كم عدد الجلسات؟',
        answer: 'تشمل الباقة ثلاث جلسات استشارية.'
      }
    ],
    seo: {
      title: 'باقة استراتيجية التقاضي | SOS Law',
      description: 'باقة استشارية لإعداد استراتيجية التقاضي.'
    },
    featured: false
  },
  {
    slug: 'arbitration-brief',
    title: 'تقرير التحكيم التجاري',
    price: 780,
    category: 'تقارير جاهزة',
    excerpt: 'إطار تحليلي لأفضل ممارسات التحكيم التجاري.',
    description: 'تقرير احترافي يوضح خطوات التحكيم التجاري الدولي.',
    tags: ['تحكيم', 'تجارة'],
    includes: ['ملخص إجراءات', 'نماذج مذكرات', 'قائمة مراجعة'],
    faqs: [
      {
        question: 'هل يشمل التقرير أمثلة تطبيقية؟',
        answer: 'نعم، يتضمن أمثلة وأدوات عملية.'
      }
    ],
    seo: {
      title: 'تقرير التحكيم التجاري | SOS Law',
      description: 'تقرير تحكيم تجاري جاهز.'
    },
    featured: false
  },
  {
    slug: 'startup-compliance-pack',
    title: 'باقة امتثال للشركات الناشئة',
    price: 1100,
    category: 'باقات استشارات',
    excerpt: 'برنامج امتثال سريع للشركات الناشئة مع وثائق أساسية.',
    description: 'باقة تجمع بين الاستشارة والوثائق الأساسية للامتثال.',
    tags: ['امتثال', 'شركات ناشئة'],
    includes: ['جلسة تأسيس', 'سياسات أساسية', 'خارطة طريق'],
    faqs: [
      {
        question: 'هل الباقة تناسب الشركات التقنية؟',
        answer: 'نعم، تم تصميمها خصيصًا للشركات التقنية والرقمية.'
      }
    ],
    seo: {
      title: 'باقة امتثال للشركات الناشئة | SOS Law',
      description: 'باقة استشارية سريعة للامتثال.'
    },
    featured: true
  },
  {
    slug: 'ip-protection-guide',
    title: 'دليل حماية الملكية الفكرية',
    price: 520,
    category: 'كتب إلكترونية',
    excerpt: 'إرشادات عملية لحماية العلامات التجارية والأسرار التجارية.',
    description: 'كتاب إلكتروني يقدم خطوات حماية الملكية الفكرية.',
    tags: ['ملكية فكرية', 'علامات تجارية'],
    includes: ['خطوات التسجيل', 'نماذج إشعار', 'دراسة حالات'],
    faqs: [
      {
        question: 'هل يشمل الدليل حماية البراءات؟',
        answer: 'نعم، يقدم ملخصًا لإجراءات البراءات.'
      }
    ],
    seo: {
      title: 'دليل حماية الملكية الفكرية | SOS Law',
      description: 'كتاب إلكتروني لحماية الملكية الفكرية.'
    },
    featured: false
  },
  {
    slug: 'risk-dashboard',
    title: 'لوحة مؤشرات المخاطر القانونية',
    price: 670,
    category: 'تقارير جاهزة',
    excerpt: 'نموذج لوحة مؤشرات جاهزة لتتبع المخاطر القانونية.',
    description: 'لوحة مؤشرات تفاعلية بصيغة قابلة للتحديث الدوري.',
    tags: ['مخاطر', 'تحليلات'],
    includes: ['لوحة مؤشرات', 'دليل استخدام', 'تصنيف المخاطر'],
    faqs: [
      {
        question: 'هل يمكن دمجها مع أنظمة أخرى؟',
        answer: 'يمكن التصدير إلى صيغ متعددة للتكامل.'
      }
    ],
    seo: {
      title: 'لوحة مؤشرات المخاطر | SOS Law',
      description: 'لوحة مؤشرات جاهزة للمخاطر القانونية.'
    },
    featured: false
  }
];
