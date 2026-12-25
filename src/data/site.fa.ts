// نسخهٔ فارسی محتوای سایت. همان اطلاعات فایل site.ts، فقط به فارسی.
// قوانین: بدون سن (فقط «اسفند ۱۳۷۳ (۱۹۹۵)»)، بدون برچسب شخصیتی، بدون اطلاعات ساختگی.

import type { AboutInfo, ExperienceInfo, Project, ServiceInfo, SiteInfo } from './site'

export const site: SiteInfo = {
  name: 'حسام ادریسی',
  role: 'توسعه‌دهندهٔ وب · توسعه‌دهندهٔ پایتون · تضمین کیفیت · مدیر محصول · اسکرام مستر · دفتر فنی',
  location: 'ایران',
  timezone: 'Asia/Tehran',
  email: 'Hesamedrisi1995@gmail.com',
  phone: '+98 935 802 3011',
  available: true,
  intro:
    'رابط‌های وب واکنش‌گرا با React و Tailwind CSS می‌سازم و پروژه‌های مهندسی را منظم نگه می‌دارم: گزارش پیشرفت، برنامهٔ زمان‌بندی، صورت‌وضعیت پیمانکار و کنترل مستندات.',
  socials: [
    { label: 'تلگرام', href: 'https://t.me/HesamEdrisi' },
    { label: 'واتس‌اپ', href: 'https://wa.me/989358023011' },
    { label: 'گیت‌هاب', href: 'https://github.com/hesam-edrisi' },
    { label: 'ایمیل', href: 'mailto:Hesamedrisi1995@gmail.com' },
  ],
  marquee: [
    'توسعهٔ وب',
    'React',
    'Tailwind CSS',
    'JavaScript',
    'چابک / اسکرام',
    'دفتر فنی',
    'گزارش MSP',
    'بررسی کیفیت',
  ],
}

export const about: AboutInfo = {
  headline: ['توسعه‌دهندهٔ وب،', 'دفتر فنی،', 'کیفیت ماندگار یکپارچه'],
  lead:
    'طرح‌ها و نیازها را به رابط‌های تمیز و واکنش‌گرا با React، JavaScript و Tailwind CSS تبدیل می‌کنم. پیش از کدنویسی در دفاتر فنی کار می‌کردم: گزارش پیشرفت، زمان‌بندی MSP، صورت‌وضعیت پیمانکاران، بررسی نقشه‌های AutoCAD و کنترل مستندات.',
  paragraphs: [
    'تحصیل در مهندسی عمران به من یاد داد نیازها را دقیق بخوانم، مستندات را مرتب نگه دارم و به مهلت‌ها پایبند باشم. امروز همین نظم را در تیم‌های چابک/اسکرام به کار می‌برم، از تیکت تا انتشار. تیکت روشن، کامیت‌های کوچک و کدی که خواندنش راحت باشد را دوست دارم.',
    'روی Bonyani، یک وب‌اپلیکیشن که با تیم ساخته شده، و روی وب‌سایت‌هایی مثل nissan-motors.info و labinofood.com کار می‌کنم. با تست نرم‌افزار (تست دستی، طراحی تست‌کیس، تست رگرسیون، Selenium)، Django، Docker و Linux هم کار می‌کنم.',
    'بیرون از کار گیتار می‌زنم، آواز می‌خوانم و ترانه می‌نویسم، شطرنج بازی می‌کنم (۱۶۵۰ رپید) و می‌دوم. زمانم را در طبیعت تالش، در باغ کیوی و در Blue Cottage می‌گذرانم.',
  ],
  facts: [
    ['ساکن', 'ایران'],
    ['تلفن', '+98 935 802 3011'],
    ['متولد', 'اسفند ۱۳۷۳ (۱۹۹۵)'],
    ['تحصیلات', 'کارشناسی مهندسی عمران'],
    ['زبان‌ها', 'فارسی (زبان مادری) · انگلیسی، Duolingo 125 (گفتار ۱۱۰ · نوشتار ۱۲۰ · خواندن ۱۴۰ · شنیدن ۱۲۰)'],
    ['مهارت‌های دیگر', 'تست نرم‌افزار، Selenium، Django، Docker، Linux'],
  ],
  skills: [
    {
      title: 'وب',
      items: ['HTML5، CSS3، JavaScript', 'React، Tailwind CSS', 'رابط‌های واکنش‌گرا', 'Node.js (مقدماتی)', 'Git و GitHub'],
    },
    {
      title: 'کیفیت و روند کار',
      items: ['تست دستی و طراحی تست‌کیس', 'گزارش باگ روشن', 'بررسی رگرسیون', 'Jira، Trello', 'چابک / اسکرام، کانبان'],
    },
    {
      title: 'دفتر فنی',
      items: ['گزارش پیشرفت', 'زمان‌بندی MSP (Microsoft Project)', 'صورت‌وضعیت پیمانکاران', 'بررسی نقشه‌های AutoCAD', 'کنترل مستندات', 'Excel'],
    },
    {
      title: 'داده و ابزارها',
      items: ['Python، Pandas، NumPy، SQL (PostgreSQL)', 'FastAPI', 'Selenium', 'Django، Docker، Linux'],
    },
  ],
  interests: {
    title: 'کتاب‌ها و علایق',
    body:
      'گیتار، آواز و ترانه‌نویسی، شطرنج (۱۶۵۰ رپید) و دویدن. گذراندن وقت در طبیعت تالش، باغ کیوی و Blue Cottage. کتاب‌هایی که دوباره به آن‌ها برمی‌گردم: Faust، The Master and Margarita، The Picture of Dorian Gray، Malakut، Upstream، The Design of Everyday Things و Between Parent and Child.',
  },
}

const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`

export const projects: Project[] = [
  {
    slug: 'bonyani',
    title: 'Bonyani App',
    category: 'وب‌اپلیکیشن',
    status: 'فعال',
    tint: '#dfe3f7',
    summary: 'پلتفرم آموزشی آنلاین برای دانش‌آموزان ایران: دوره‌ها بر اساس پایه و رشته، بسته‌های ویژه شب امتحان و دوره‌های کنکور، روی وب و موبایل. توسعهٔ وب، توسعهٔ هوش مصنوعی و تست نرم‌افزار با React، JavaScript و Tailwind CSS در تیم اسکرام.',
    role: ['توسعهٔ وب', 'توسعهٔ هوش مصنوعی', 'تست QA / نرم‌افزار', 'کار تیمی اسکرام'],
    deliverables: ['رابط React واکنش‌گرا', 'کامپوننت‌های Tailwind', 'قابلیت‌های هوش مصنوعی', 'تست نرم‌افزار', 'کار مبتنی بر تیکت'],
    link: 'https://bonyani.ir/fa/app',
    cover: asset('images/projects/bonyani.webp'),
    body: [
      'بنیان یک پلتفرم آموزش آنلاین برای دانش‌آموزان ایران است. دوره‌ها را بر اساس پایه (هفتم تا دوازدهم) و رشته (ریاضی، تجربی و انسانی) دسته‌بندی می‌کند. بسته‌های ویژه شب امتحان و دوره‌های کنکور هم دارد، با نام مدرس، قیمت و اعتبار ۱۲ ماهه. این پلتفرم روی وب و به شکل اپلیکیشن موبایل در دسترس است.',
      'در این پروژه، من با تیم به‌عنوان توسعه‌دهندهٔ وب، توسعه‌دهنده هوش مصنوعی و تستر نرم‌افزار کار می‌کنم. طرح‌ها و نیازها را به رابط‌های واکنش‌گرا با React، JavaScript و Tailwind CSS تبدیل می‌کنم، روی بخش‌های هوش مصنوعی محصول کار می‌کنم و اپلیکیشن را به‌عنوان QA تست می‌کنم. تیم در دوره‌های چابک/اسکرام کار می‌کند. تیکت، کامیت‌های کوچک و ارتباط روشن کار مشترک را پیش می‌برد و من همین‌طور دوست دارم بسازم.',
      'اپلیکیشن در bonyani.ir/fa/app فعال است و نسخهٔ موبایل هم دارد.',
    ],
    size: 'large',
  },
  {
    slug: 'nissan-motors-info',
    title: 'Nissan Motors Info',
    category: 'وب‌سایت',
    status: 'فعال',
    tint: '#dce3ee',
    summary: 'پروژهٔ وب‌سایت، فعال در nissan-motors.info.',
    role: ['پروژهٔ وب‌سایت'],
    deliverables: ['وب‌سایت'],
    link: 'https://nissan-motors.info',
    cover: asset('images/projects/nissan-motors-info.webp'),
    body: [
      'Nissan Motors Info یک پروژهٔ وب‌سایت است. در nissan-motors.info فعال است.',
      'در این سایت ایده‌های تازه را تمرین می‌کنم و مهارت وب خود را تیز نگه می‌دارم.',
    ],
    size: 'small',
  },
  {
    slug: 'labino-food',
    title: 'Labino Food',
    category: 'وب‌سایت',
    status: 'فعال',
    tint: '#f1e6d2',
    summary: 'پروژهٔ وب‌سایت برای Labino Food، فعال در labinofood.com.',
    role: ['پروژهٔ وب‌سایت'],
    deliverables: ['وب‌سایت'],
    link: 'https://labinofood.com',
    cover: asset('images/projects/labino-food.webp'),
    body: [
      'Labino Food یک پروژهٔ وب‌سایت است. در labinofood.com فعال است.',
      'در این سایت چیدمان‌ها، ساختار محتوا و ایده‌های سرعت سایت را امتحان می‌کنم.',
    ],
    size: 'small',
  },
  {
    slug: 'blue-cottage-talesh',
    title: 'Blue Cottage Talesh',
    category: 'بازسازی و اقامتگاه',
    status: 'تکمیل‌شده',
    tint: '#dde6dc',
    summary: 'پروژهٔ بازسازی تکمیل‌شده: Blue Cottage، اقامتگاهی در تالش.',
    role: ['بازسازی', 'اقامتگاه'],
    deliverables: ['اقامتگاه بازسازی‌شده'],
    link: 'https://www.instagram.com/talesh.garden',
    linkText: 'دنبال کردن در اینستاگرام',
    cover: asset('images/projects/blue-cottage-talesh.webp'),
    body: [
      'Blue Cottage یک اقامتگاه در تالش است. این پروژه بازسازی ساختمان به یک اقامتگاه تکمیل‌شده است.',
      'پروژه تکمیل شده است. Blue Cottage را در اینستاگرام ببینید: @talesh.garden.',
      'Blue Cottage در طبیعت تالش است، نزدیک باغ کیویی که در آن وقت می‌گذرانم.',
    ],
    size: 'large',
  },
]

export const services: ServiceInfo[] = [
  {
    title: 'توسعهٔ وب',
    body: 'رابط‌های واکنش‌گرا با React، JavaScript و Tailwind CSS. کامپوننت‌های قابل استفادهٔ مجدد، چیدمانی که روی موبایل و دسکتاپ درست کار می‌کند، و هم‌راستایی با تیم اسکرام و ابزار تیکت شما.',
  },
  {
    title: 'تست دستی و تضمین کیفیت',
    body: 'تست‌کیس‌هایی که دیگران هم بتوانند اجرا کنند، گزارش باگ روشن با مراحل بازتولید، چک‌لیست رگرسیون و روند کاری Jira. با Selenium هم تست‌ها را خودکار می‌کنم.',
  },
  {
    title: 'گزارش‌دهی و برنامه‌ریزی',
    body: 'گزارش پیشرفت، زمان‌بندی در Microsoft Project (MSP)، صورت‌وضعیت پیمانکاران و پیگیری با Excel. گزارش منظم و قابل اتکا برای مدیران و ذی‌نفعان.',
  },
  {
    title: 'دفتر فنی و کنترل مستندات',
    body: 'بررسی نقشه‌های AutoCAD، دفتر ثبت مستندات، نسخه‌بندی و بایگانی قابل پیگیری. سوابقی که تیم کارگاه، پیمانکار و مدیریت بتوانند به آن اعتماد کنند.',
  },
]

export const experience: ExperienceInfo[] = [
  {
    period: '',
    title: 'توسعه‌دهندهٔ وب',
    detail: 'React، JavaScript و Tailwind CSS در تیم‌های چابک/اسکرام. پروژه: اپلیکیشن Bonyani.',
  },
  {
    period: '',
    title: 'توسعه‌دهندهٔ پایتون',
    detail: 'Python، Pandas، NumPy، FastAPI و PostgreSQL.',
  },
  {
    period: '',
    title: 'تضمین کیفیت (QA)',
    detail: 'تست دستی، طراحی تست‌کیس، گزارش باگ روشن، بررسی رگرسیون، Jira و خودکارسازی با Selenium.',
  },
  {
    period: '',
    title: 'مدیر محصول',
    detail: 'برنامه‌ریزی، گزارش پیشرفت، زمان‌بندی MSP، ارتباط با ذی‌نفعان و نیازهای روشن.',
  },
  {
    period: '',
    title: 'اسکرام مستر',
    detail: 'روند کاری چابک/اسکرام: تیکت روشن، کامیت‌های کوچک و بازبینی منظم.',
  },
  {
    period: '',
    title: 'کارشناس دفتر فنی',
    detail: 'گزارش پیشرفت، زمان‌بندی MSP، صورت‌وضعیت پیمانکاران، بررسی نقشه‌های AutoCAD و کنترل مستندات.',
  },
  {
    period: '',
    title: 'کارشناس دفتر فنی — پروژهٔ پل اسالم',
    detail: 'مشارکت در پروژهٔ پل اسالم در اسالم به عنوان کارشناس دفتر فنی.',
  },
  {
    period: '',
    title: 'کارشناسی مهندسی عمران',
    detail: 'کارشناسی مهندسی عمران.',
  },
]
