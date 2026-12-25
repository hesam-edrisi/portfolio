// النسخة العربية لمحتوى الموقع. نفس معلومات site.ts، بالعربية فقط.

import type { AboutInfo, ExperienceInfo, Project, ServiceInfo, SiteInfo } from './site'

export const site: SiteInfo = {
  name: 'حسام إدريسي',
  role: 'مطور ويب · مطور Python · ضمان الجودة · مدير منتج · Scrum Master · المكتب الفني',
  location: 'إيران',
  timezone: 'Asia/Tehran',
  email: 'Hesamedrisi1995@gmail.com',
  phone: '+98 935 802 3011',
  available: true,
  intro:
    'أبني واجهات ويب متجاوبة باستخدام React وTailwind CSS، وأحافظ على تنظيم المشاريع الهندسية: تقارير التقدم، الجداول الزمنية، مستخلصات الدفع وضبط المستندات.',
  socials: [
    { label: 'تيليجرام', href: 'https://t.me/HesamEdrisi' },
    { label: 'واتساب', href: 'https://wa.me/989358023011' },
    { label: 'GitHub', href: 'https://github.com/hesam-edrisi' },
    { label: 'البريد الإلكتروني', href: 'mailto:Hesamedrisi1995@gmail.com' },
  ],
  marquee: [
    'تطوير الويب',
    'React',
    'Tailwind CSS',
    'JavaScript',
    'Agile / Scrum',
    'المكتب الفني',
    'تقارير MSP',
    'فحص الجودة',
  ],
}

export const about: AboutInfo = {
  headline: ['مطور ويب،', 'المكتب الفني،', 'جودة متينة ومتكاملة'],
  lead:
    'أحوّل التصاميم والمتطلبات إلى واجهات نظيفة ومتجاوبة باستخدام React وJavaScript وTailwind CSS. قبل البرمجة عملت في المكاتب الفنية: تقارير التقدم، جداول MSP الزمنية، مستخلصات المقاولين، مراجعة مخططات AutoCAD وضبط المستندات.',
  paragraphs: [
    'دراستي لبكالوريوس الهندسة المدنية علّمتني أن أقرأ المتطلبات بعناية، وأحافظ على ترتيب المستندات، وألتزم بالمواعيد. اليوم أستخدم هذا النظام نفسه في فرق Agile/Scrum، من التذكرة حتى الإصدار. أحب التذاكر الواضحة والالتزامات الصغيرة والكود السهل القراءة.',
    'أعمل على Bonyani، وهو تطبيق ويب أُنجز مع فريق، وعلى مواقع مثل nissan-motors.info وlabinofood.com. أعمل أيضاً في اختبار البرمجيات (الاختبار اليدوي، حالات الاختبار، اختبار الانحدار، Selenium)، وDjango وDocker وLinux.',
    'خارج العمل أعزف الغيتار، وأغني وأكتب الأغاني، وألعب الشطرنج (1650 Rapid) وأجري. أقضي وقتي في طبيعة طالش، وفي بستان الكيوي وفي Blue Cottage.',
  ],
  facts: [
    ['المقر', 'إيران'],
    ['الهاتف', '+98 935 802 3011'],
    ['الميلاد', 'إسفند 1373 (1995)'],
    ['التعليم', 'بكالوريوس هندسة مدنية'],
    ['اللغات', 'الفارسية (اللغة الأم) · الإنجليزية، Duolingo 125 (التحدث 110 · الكتابة 120 · القراءة 140 · الاستماع 120)'],
    ['مهارات أخرى', 'اختبار البرمجيات، Selenium، Django، Docker، Linux'],
  ],
  skills: [
    {
      title: 'الويب',
      items: ['HTML5، CSS3، JavaScript', 'React، Tailwind CSS', 'واجهات متجاوبة', 'Node.js (أساسي)', 'Git وGitHub'],
    },
    {
      title: 'الجودة وسير العمل',
      items: ['الاختبار اليدوي وحالات الاختبار', 'تقارير أخطاء واضحة', 'فحوص الانحدار', 'Jira، Trello', 'Agile / Scrum، Kanban'],
    },
    {
      title: 'المكتب الفني',
      items: ['تقارير التقدم', 'جداول MSP (Microsoft Project)', 'مستخلصات المقاولين', 'مراجعة مخططات AutoCAD', 'ضبط المستندات', 'Excel'],
    },
    {
      title: 'البيانات والأدوات',
      items: ['Python، Pandas، NumPy، SQL (PostgreSQL)', 'FastAPI', 'Selenium', 'Django، Docker، Linux'],
    },
  ],
  interests: {
    title: 'الكتب والاهتمامات',
    body:
      'الغيتار والغناء وكتابة الأغاني والشطرنج (1650 Rapid) والجري. وقت في طبيعة طالش وبستان الكيوي وBlue Cottage. كتب أعود إليها: Faust، The Master and Margarita، The Picture of Dorian Gray، Malakut، Upstream، The Design of Everyday Things وBetween Parent and Child.',
  },
}

const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`

export const projects: Project[] = [
  {
    slug: 'bonyani',
    title: 'Bonyani App',
    category: 'تطبيق ويب',
    status: 'يعمل',
    tint: '#dfe3f7',
    summary: 'منصة تعليمية عبر الإنترنت لطلاب المدارس في إيران: دورات حسب الصف والمجال، حزم خاصة لليالي الامتحان ودورات الكونكور، على الويب والجوال. تطوير الويب وتطوير الذكاء الاصطناعي واختبار البرمجيات باستخدام React وJavaScript وTailwind CSS في فريق Scrum.',
    role: ['تطوير الويب', 'تطوير الذكاء الاصطناعي', 'ضمان الجودة / اختبار البرمجيات', 'عمل جماعي Scrum'],
    deliverables: ['واجهة React متجاوبة', 'مكونات Tailwind', 'خصائص ذكاء اصطناعي', 'اختبار البرمجيات', 'عمل قائم على التذاكر'],
    link: 'https://bonyani.ir/fa/app',
    cover: asset('images/projects/bonyani.webp'),
    body: [
      'بنيان منصة تعليمية عبر الإنترنت لطلاب المدارس في إيران. تصنّف الدورات حسب الصف (السابع إلى الثاني عشر) والمجال (رياضيات، علوم، أدبي). فيها أيضاً حزم خاصة لليالي الامتحان ودورات الكونكور، مع أسماء المدرسين والأسعار وفترة وصول 12 شهراً. المنصة متاحة على الويب وكتطبيق للجوال.',
      'في هذا المشروع أعمل مع الفريق مطور ويب ومطور ذكاء اصطناعي ومختبر برمجيات. أحوّل التصاميم والمتطلبات إلى واجهات متجاوبة باستخدام React وJavaScript وTailwind CSS، وأعمل على أجزاء الذكاء الاصطناعي في المنتج، وأختبر التطبيق ضمن ضمان الجودة. يعمل الفريق بدورات Agile/Scrum. التذاكر والالتزامات الصغيرة والتواصل الواضح تحرّك العمل المشترك، وهكذا أحب أن أبني.',
      'التطبيق يعمل على bonyani.ir/fa/app وله نسخة للجوال أيضاً.',
    ],
    size: 'large',
  },
  {
    slug: 'nissan-motors-info',
    title: 'Nissan Motors Info',
    category: 'موقع إلكتروني',
    status: 'يعمل',
    tint: '#dce3ee',
    summary: 'مشروع موقع إلكتروني، يعمل على nissan-motors.info.',
    role: ['مشروع موقع إلكتروني'],
    deliverables: ['موقع إلكتروني'],
    link: 'https://nissan-motors.info',
    cover: asset('images/projects/nissan-motors-info.webp'),
    body: [
      'Nissan Motors Info مشروع موقع إلكتروني. يعمل على nissan-motors.info.',
      'في هذا الموقع أجرّب أفكاراً جديدة وأبقي مهاراتي في الويب حادة.',
    ],
    size: 'small',
  },
  {
    slug: 'labino-food',
    title: 'Labino Food',
    category: 'موقع إلكتروني',
    status: 'يعمل',
    tint: '#f1e6d2',
    summary: 'مشروع موقع إلكتروني لـ Labino Food، يعمل على labinofood.com.',
    role: ['مشروع موقع إلكتروني'],
    deliverables: ['موقع إلكتروني'],
    link: 'https://labinofood.com',
    cover: asset('images/projects/labino-food.webp'),
    body: [
      'Labino Food مشروع موقع إلكتروني. يعمل على labinofood.com.',
      'في هذا الموقع أجرّب التخطيطات وبنية المحتوى وأفكار سرعة الموقع.',
    ],
    size: 'small',
  },
  {
    slug: 'blue-cottage-talesh',
    title: 'Blue Cottage Talesh',
    category: 'ترميم وبيت ضيافة',
    status: 'مكتمل',
    tint: '#dde6dc',
    summary: 'مشروع ترميم مكتمل: Blue Cottage، بيت ضيافة في طالش.',
    role: ['ترميم', 'بيت ضيافة'],
    deliverables: ['بيت ضيافة مُرمَّم'],
    link: 'https://www.instagram.com/talesh.garden',
    linkText: 'المتابعة على Instagram',
    cover: asset('images/projects/blue-cottage-talesh.webp'),
    body: [
      'Blue Cottage بيت ضيافة في طالش. هذا المشروع هو ترميم المبنى ليصبح بيت ضيافة مكتملاً.',
      'المشروع مكتمل. يمكنك مشاهدة Blue Cottage على Instagram: @talesh.garden.',
      'يقع Blue Cottage في طبيعة طالش، قرب بستان الكيوي الذي أقضي فيه وقتي.',
    ],
    size: 'large',
  },
]

export const services: ServiceInfo[] = [
  {
    title: 'تطوير الويب',
    body: 'واجهات متجاوبة مبنية بـ React وJavaScript وTailwind CSS. مكونات قابلة لإعادة الاستخدام، وتخطيطات تعمل على الجوال والحاسوب، وعمل منسجم مع فريق Scrum وأداة التذاكر لديك.',
  },
  {
    title: 'الاختبار اليدوي وضمان الجودة',
    body: 'حالات اختبار يمكن للآخرين تنفيذها، وتقارير أخطاء واضحة بخطوات إعادة الإنتاج، وقوائم فحص الانحدار وسير عمل Jira. كما أؤتمت الفحوص باستخدام Selenium.',
  },
  {
    title: 'التقارير والتخطيط',
    body: 'تقارير التقدم، والجداول الزمنية في Microsoft Project (MSP)، ومستخلصات المقاولين والمتابعة عبر Excel. تقارير منتظمة وموثوقة للمديرين وأصحاب المصلحة.',
  },
  {
    title: 'المكتب الفني وضبط المستندات',
    body: 'مراجعة مخططات AutoCAD، وسجلات المستندات، والأرشفة بنسخها القابلة للتتبع. سجلات يثق بها فريق الموقع والمقاول والإدارة.',
  },
]

export const experience: ExperienceInfo[] = [
  {
    period: '',
    title: 'مطور ويب',
    detail: 'React وJavaScript وTailwind CSS في فرق Agile/Scrum. المشروع: تطبيق Bonyani.',
  },
  {
    period: '',
    title: 'مطور Python',
    detail: 'Python، Pandas، NumPy، FastAPI وPostgreSQL.',
  },
  {
    period: '',
    title: 'ضمان الجودة (QA)',
    detail: 'الاختبار اليدوي، حالات الاختبار، تقارير أخطاء واضحة، فحوص الانحدار، Jira والأتمتة بـ Selenium.',
  },
  {
    period: '',
    title: 'مدير منتج',
    detail: 'التخطيط، تقارير التقدم، الجداول الزمنية في MSP، التواصل مع أصحاب المصلحة والمتطلبات الواضحة.',
  },
  {
    period: '',
    title: 'Scrum Master',
    detail: 'سير عمل Agile/Scrum: تذاكر واضحة، التزامات صغيرة ومراجعات منتظمة.',
  },
  {
    period: '',
    title: 'أخصائي المكتب الفني',
    detail: 'تقارير التقدم، جداول MSP، مستخلصات المقاولين، مراجعة مخططات AutoCAD وضبط المستندات.',
  },
  {
    period: '',
    title: 'مشروع جسر أسالم — أخصائي المكتب الفني',
    detail: 'المشاركة في مشروع جسر أسالم في أسالم بصفتي أخصائي مكتب فني.',
  },
  {
    period: '',
    title: 'بكالوريوس هندسة مدنية',
    detail: 'بكالوريوس العلوم في الهندسة المدنية.',
  },
]
