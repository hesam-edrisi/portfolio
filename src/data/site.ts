// Everything about Hesam lives here. The pages read from this file.
// Rules: no age (only Born Esfand 1373 (1995)), no personality labels,
// no invented facts. [TODO: ...] marks details only Hesam can confirm.

export const site = {
  name: 'Hesam Edrisi',
  role: 'Web Developer · Python Developer · QA · Product Manager · Scrum Master · Technical Office',
  location: 'Iran',
  timezone: 'Asia/Tehran',
  email: 'Hesamedrisi1995@gmail.com',
  phone: '+98 935 802 3011',
  available: true,
  intro:
    'I build responsive web interfaces with React and Tailwind CSS, and I keep engineering projects organised: progress reports, schedules, payment certificates and document control.',
  socials: [
    { label: 'Telegram', href: 'https://t.me/HesamEdrisi' },
    { label: 'WhatsApp', href: 'https://wa.me/989358023011' },
    { label: 'GitHub', href: 'https://github.com/hesam-edrisi' },
    { label: 'Email', href: 'mailto:Hesamedrisi1995@gmail.com' },
  ],
  marquee: [
    'Web development',
    'React',
    'Tailwind CSS',
    'JavaScript',
    'Agile / Scrum',
    'Technical office',
    'MSP reporting',
    'Quality checks',
  ],
}

export const about = {
  headline: ['Web developer,', 'technical office,', 'enduring, unified quality'],
  lead:
    'I turn designs and requirements into clean, responsive interfaces with React, JavaScript and Tailwind CSS. Before code, I worked in technical offices: progress reports, MSP schedules, contractor payment certificates, AutoCAD drawing review and document control.',
  paragraphs: [
    'My B.Sc. in Civil Engineering trained me to read requirements carefully, keep documents in order and respect deadlines. Today I use the same discipline in Agile/Scrum teams, from ticket to release. I like clear tickets, small commits and code that is easy to read.',
    'I work on Bonyani, a web app built with a team, and on websites such as nissan-motors.info and labinofood.com. I also work with software testing (manual testing, test cases, regression, Selenium), Django, Docker and Linux.',
    'Outside work I play guitar, sing and write songs, play chess (1650 Rapid) and run. I spend time in the nature of Talesh, in the kiwi garden and at Blue Cottage.',
  ],
  facts: [
    ['Based in', 'Iran'],
    ['Phone', '+98 935 802 3011'],
    ['Born', 'Esfand 1373 (1995)'],
    ['Education', 'B.Sc. Civil Engineering'],
    ['Languages', 'Persian (native) · English, Duolingo 125 (Speaking 110 · Writing 120 · Reading 140 · Listening 120)'],
    ['Also skilled in', 'Software testing, Selenium, Django, Docker, Linux'],
  ],
  skills: [
    {
      title: 'Web',
      items: ['HTML5, CSS3, JavaScript', 'React, Tailwind CSS', 'Responsive interfaces', 'Node.js (basic)', 'Git and GitHub'],
    },
    {
      title: 'Quality and workflow',
      items: ['Manual testing and test cases', 'Clear bug reports', 'Regression checks', 'Jira, Trello', 'Agile / Scrum, Kanban'],
    },
    {
      title: 'Technical office',
      items: ['Progress reports', 'MSP (Microsoft Project) schedules', 'Contractor payment certificates', 'AutoCAD drawing review', 'Document control', 'Excel'],
    },
    {
      title: 'Data and tools',
      items: ['Python, Pandas, NumPy, SQL (PostgreSQL)', 'FastAPI', 'Selenium', 'Django, Docker, Linux'],
    },
  ],
  interests: {
    title: 'Books and interests',
    body:
      'Guitar, singing and songwriting, chess (1650 Rapid) and running. Time in the nature of Talesh, the kiwi garden and Blue Cottage. Books I return to: Faust, The Master and Margarita, The Picture of Dorian Gray, Malakut, Upstream, The Design of Everyday Things and Between Parent and Child.',
  },
}

export interface Project {
  slug: string
  title: string
  category: string
  status: string
  cover?: string
  tint: string
  summary: string
  role: string[]
  deliverables: string[]
  link?: string
  linkText?: string
  body: string[]
  size: 'large' | 'small'
}

const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`

export const projects: Project[] = [
  {
    slug: 'bonyani',
    title: 'Bonyani App',
    category: 'Web app',
    status: 'Live',
    tint: '#dfe3f7',
    summary: 'A live online learning platform for school students in Iran: courses by grade and field, exam-night packages and konkur courses, on web and mobile. Web development, AI development and software testing with React, JavaScript and Tailwind CSS in an Agile/Scrum team.',
    role: ['Web Development', 'AI Development', 'QA / Software Testing', 'Scrum teamwork'],
    deliverables: ['Responsive React UI', 'Tailwind components', 'AI features', 'Software testing', 'Ticket-based workflow'],
    link: 'https://bonyani.ir/fa/app',
    cover: asset('images/projects/bonyani.webp'),
    body: [
      'Bonyani is an online learning platform for school students in Iran. It lists courses by grade, from 7th to 12th, and by field: math, science and humanities. It also has special exam-night packages and konkur courses, with teacher names, prices and a 12-month access period. The platform runs on the web and as a mobile app.',
      'On this project I work with a team as a web developer, AI developer and software tester. I turn designs and requirements into responsive interfaces with React, JavaScript and Tailwind CSS, work on the AI parts of the product, and test the app as QA. The team works in Agile/Scrum cycles. Tickets, small commits and clear communication keep shared work moving, and that is how I like to build.',
      'The app is live at bonyani.ir/fa/app and has a mobile app too.',
    ],
    size: 'large',
  },
  {
    slug: 'nissan-motors-info',
    title: 'Nissan Motors Info',
    category: 'Website',
    status: 'Live',
    tint: '#dce3ee',
    summary: 'A website project, live at nissan-motors.info.',
    role: ['Website project'],
    deliverables: ['Website'],
    link: 'https://nissan-motors.info',
    cover: asset('images/projects/nissan-motors-info.webp'),
    body: [
      'Nissan Motors Info is a website project. It is live at nissan-motors.info.',
      'On this site I try new ideas and keep my web skills sharp.',
    ],
    size: 'small',
  },
  {
    slug: 'labino-food',
    title: 'Labino Food',
    category: 'Website',
    status: 'Live',
    tint: '#f1e6d2',
    summary: 'A website project for Labino Food, live at labinofood.com.',
    role: ['Website project'],
    deliverables: ['Website'],
    link: 'https://labinofood.com',
    cover: asset('images/projects/labino-food.webp'),
    body: [
      'Labino Food is a website project. It is live at labinofood.com.',
      'On this site I try layouts, content structure and performance ideas.',
    ],
    size: 'small',
  },
  {
    slug: 'blue-cottage-talesh',
    title: 'Blue Cottage Talesh',
    category: 'Renovation and guesthouse',
    status: 'Completed',
    tint: '#dde6dc',
    summary: 'A completed renovation project: Blue Cottage, a guesthouse in Talesh.',
    role: ['Renovation', 'Guesthouse'],
    deliverables: ['Renovated guesthouse'],
    link: 'https://www.instagram.com/talesh.garden',
    linkText: 'Follow on Instagram',
    cover: asset('images/projects/blue-cottage-talesh.webp'),
    body: [
      'Blue Cottage is a guesthouse in Talesh. This project is the renovation of the building into a finished guesthouse.',
      'The project is completed. You can see Blue Cottage on Instagram: @talesh.garden.',
      'Blue Cottage sits in the nature of Talesh, near the kiwi garden where I spend time.',
    ],
    size: 'large',
  },
]

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)

export type SiteInfo = typeof site
export type AboutInfo = typeof about
export type ServiceInfo = (typeof services)[number]
export type ExperienceInfo = (typeof experience)[number]

export const services = [
  {
    title: 'Web development',
    body: 'Responsive interfaces built with React, JavaScript and Tailwind CSS. Reusable components, layouts that work on phone and desktop, and work inside your Scrum team and ticket tool.',
  },
  {
    title: 'Manual testing and QA',
    body: 'Test cases that others can run, clear bug reports with steps to reproduce, regression checklists and Jira workflow. I also automate checks with Selenium.',
  },
  {
    title: 'Reporting and planning',
    body: 'Progress reports, schedules in Microsoft Project (MSP), contractor payment certificates and Excel tracking. Regular, reliable reporting for managers and stakeholders.',
  },
  {
    title: 'Technical office and document control',
    body: 'AutoCAD drawing review, document registers, versioned records and traceable files. Records that site teams, contractors and management can trust.',
  },
]

export const experience = [
  {
    period: '',
    title: 'Web Developer',
    detail: 'React, JavaScript and Tailwind CSS in Agile/Scrum teams. Project: Bonyani app.',
  },
  {
    period: '',
    title: 'Python Developer',
    detail: 'Python, Pandas, NumPy, FastAPI and PostgreSQL.',
  },
  {
    period: '',
    title: 'QA',
    detail: 'Manual testing, test cases, clear bug reports, regression checks, Jira and automation with Selenium.',
  },
  {
    period: '',
    title: 'Product Manager',
    detail: 'Planning, progress reports, schedules in MSP, stakeholder communication and clear requirements.',
  },
  {
    period: '',
    title: 'Scrum Master',
    detail: 'Agile/Scrum workflow: clear tickets, small commits and regular reviews.',
  },
  {
    period: '',
    title: 'Technical Office Specialist',
    detail: 'Progress reports, MSP schedules, contractor payment certificates, AutoCAD review and document control.',
  },
  {
    period: '',
    title: 'Eslam Bridge Project — Technical Office Specialist',
    detail: 'Participation in the Eslam Bridge project in Asalem as a technical office specialist.',
  },
  {
    period: '',
    title: 'B.Sc. Civil Engineering',
    detail: 'Bachelor of Science in Civil Engineering.',
  },
]
