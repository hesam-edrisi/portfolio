// متن‌های ثابت صفحه‌ها (دکمه‌ها، برچسب‌ها و عنوان‌ها) به انگلیسی و فارسی.

export const ui = {
  nav: {
    work: 'Work',
    about: 'About',
    contact: 'Contact',
    switchLabel: 'فارسی',
    switchAria: 'Switch to Persian',
    themeDark: 'Switch to dark mode',
    themeLight: 'Switch to light mode',
  },
  home: {
    heading: ['Code, plans', 'and clear', 'reports'],
    selectedWork: 'Selected work',
    countSuffix: 'projects, client and personal',
    moreAbout: 'More about me',
    whatIDo: 'What I do',
    servicesLead: 'Four areas where I have real work to show.',
  },
  about: { skills: 'Skills', experience: 'Experience and education' },
  work: {
    allWork: 'All work',
    client: 'Client',
    status: 'Status',
    role: 'Role',
    delivered: 'Delivered',
    visit: 'Visit the site',
    next: 'Next project',
  },
  card: { view: 'View project' },
  footer: {
    heading: ['Let’s make', 'something {accent}'],
    accent: 'good',
    available: 'Open to work and collaboration',
    unavailable: 'Not available at the moment',
    thankYou: 'Thank you',
    demoDone: 'Demo complete. Your message was validated, but was not saved or sent.',
    demoForm: 'Demo form. Messages are not saved or sent.',
    name: 'Your name',
    email: 'Email',
    message: 'A few words about the project',
    send: 'Send',
    sendError: 'Could not submit. Try again.',
  },
  title: 'Hesam Edrisi — Front-End Developer, Technical Office',
}

export type Ui = typeof ui
