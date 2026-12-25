// النصوص الثابتة للصفحات بالعربية.

import type { Ui } from './ui'

export const ui: Ui = {
  nav: {
    work: 'الأعمال',
    about: 'نبذة',
    contact: 'تواصل',
    switchLabel: 'English',
    switchAria: 'Switch to English',
    themeDark: 'التبديل إلى الوضع الداكن',
    themeLight: 'التبديل إلى الوضع الفاتح',
  },
  home: {
    heading: ['كود وخطط', 'وتقارير', 'واضحة'],
    selectedWork: 'أعمال مختارة',
    countSuffix: 'مشاريع',
    moreAbout: 'المزيد عني',
    whatIDo: 'ما أقدمه',
    servicesLead: 'أربعة مجالات لدي فيها أعمال حقيقية أعرضها.',
  },
  about: { skills: 'المهارات', experience: 'الخبرة والتعليم' },
  work: {
    allWork: 'كل الأعمال',
    status: 'الحالة',
    role: 'الدور',
    delivered: 'المخرجات',
    visit: 'زيارة الموقع',
    next: 'المشروع التالي',
  },
  card: { view: 'عرض المشروع' },
  footer: {
    heading: ['لنصنع', 'شيئاً {accent}'],
    accent: 'جيداً',
    available: 'متاح للعمل والتعاون',
    unavailable: 'غير متاح في الوقت الحالي',
    thankYou: 'شكراً لك',
    demoDone: 'اكتمل النموذج التجريبي. تم التحقق من رسالتك، لكنها لم تُحفظ أو تُرسل.',
    demoForm: 'نموذج تجريبي. لا تُحفظ الرسائل ولا تُرسل.',
    name: 'اسمك',
    email: 'البريد الإلكتروني',
    message: 'بضع كلمات عن المشروع',
    send: 'إرسال',
    sendError: 'تعذر الإرسال. حاول مرة أخرى.',
  },
  title: 'حسام إدريسي — مطور ويب، مطور Python، ضمان الجودة، مدير منتج، Scrum Master',
}
