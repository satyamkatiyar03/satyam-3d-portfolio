export const profile = {
  name: 'Satyam Katiyar',
  brand: 'SATYAM',
  brandLast: 'KATIYAR',
  role: 'Full-stack developer',
  tagline:
    'I build React and Next.js interfaces, Node.js APIs, and Python automation with Scrapy, Selenium, and Playwright.',
  about:
    'I am Satyam Katiyar, a full stack developer at Digitem Technologies Private Limited in Gurugram. I have been there for three years, and the full stack role started in March 2026. I build the screen in React and Next.js and the server in Node.js, and I use Python when the job is data or automation.',
  quote:
    'I like software that is clear to use, solid to read, and reliable when it runs on its own.',
  location: 'Gurugram & Kanpur, India',
  phone: '+91 6388711107',
  phoneHref: 'tel:+916388711107',
  email: 'satyamkatiyar03@gmail.com',
  emailHref: 'mailto:satyamkatiyar03@gmail.com',
  company: 'Digitem Technologies Private Limited',
  since: 'Full stack since March 2026',
  photo: '/satyam.jpg',
  socials: [
    { label: 'WhatsApp', href: 'https://wa.me/916388711107' },
    { label: 'GitHub', href: 'https://github.com/satyamkatiyar03' },
    { label: 'Instagram', href: 'https://www.instagram.com/satyamkatiyar03' },
  ],
}

export const roles = [
  'Full-stack developer',
  'React & Next.js',
  'Node.js APIs',
  'Python · Scrapy · Playwright',
]

export const navLinks = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Work', href: '#work', id: 'work' },
  { label: 'Stack', href: '#stack', id: 'stack' },
  { label: 'Path', href: '#experience', id: 'experience' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

export const stats = [
  { value: 3, suffix: '+', label: 'Years at Digitem' },
  { value: 10, suffix: '', label: 'Tools in daily use' },
  { value: 4, suffix: '', label: 'Kinds of work I take on' },
]

export const workKinds = [
  {
    id: '01',
    title: 'Product interfaces',
    stack: 'React · Next.js',
    body: 'Screens, flows, and the small states in between: loading, empty, error, and the layout on a phone.',
    points: [
      'Page structure and responsive layout',
      'Components that stay easy to change',
      'Next.js when the app needs routing and speed',
    ],
  },
  {
    id: '02',
    title: 'APIs and access',
    stack: 'Node.js · Postman · Keycloak',
    body: 'Endpoints, checks, and login. Postman proves a request before the UI depends on it. Keycloak holds roles and sign-in.',
    points: [
      'Node.js APIs the front end can trust',
      'Collections that document each request',
      'Login, roles, and protected routes',
    ],
  },
  {
    id: '03',
    title: 'Data from the web',
    stack: 'Python · Scrapy',
    body: 'Structured collection: what to visit, what to keep, and how the result should look when it lands.',
    points: [
      'Spiders aimed at the pages you name',
      'Clean fields instead of a raw dump',
      'A repeatable run, not a one-off script',
    ],
  },
  {
    id: '04',
    title: 'Browser automation',
    stack: 'Selenium · Playwright',
    body: 'Flows a person would click: open the page, fill the form, wait, and check the result.',
    points: [
      'End-to-end paths through a real browser',
      'Repeating tasks that used to be manual',
      'Failures you can see, not a silent script',
    ],
  },
]

export const stack = [
  { name: 'Node.js', desc: 'APIs and server logic' },
  { name: 'React', desc: 'Interactive product UI' },
  { name: 'Next.js', desc: 'Routing and performance' },
  { name: 'Python', desc: 'Data and automation' },
  { name: 'Scrapy', desc: 'Structured scraping' },
  { name: 'Selenium', desc: 'Browser flows' },
  { name: 'Playwright', desc: 'Reliable E2E runs' },
  { name: 'Keycloak', desc: 'Auth and roles' },
  { name: 'Git', desc: 'Version history' },
  { name: 'Postman', desc: 'API verification' },
]

export const timeline = [
  {
    period: 'March 2026 — Present',
    short: '2026 →',
    title: 'Full Stack Developer',
    stack: 'React · Next.js · Node.js',
    body: 'Screens in React and Next.js, backend in Node.js, with Git and Postman on every release.',
  },
  {
    period: 'July 2024 — March 2026',
    short: '2024–26',
    title: 'Frontend & Backend Developer',
    stack: 'React · Next.js · Node.js',
    body: 'Built product screens and server-side Node.js work up to the full stack role.',
  },
  {
    period: 'October 2023 — July 2024',
    short: '2023–24',
    title: 'Junior Web Developer',
    stack: 'React · Next.js',
    body: 'Turned designs into responsive pages people can actually use.',
  },
  {
    period: 'July 2023 — October 2023',
    short: '2023',
    title: 'Web Developer Intern',
    stack: 'React',
    body: 'Joined the team learning components, state, and clean UI.',
  },
]

export const processSteps = [
  {
    id: '01',
    title: 'Hear the job',
    body: 'A page, an API, a login, or a browser task. Start from what should happen and what “done” looks like.',
  },
  {
    id: '02',
    title: 'Pick the tool',
    body: 'React or Next.js for the screen. Node for the API. Python and Scrapy for data. Playwright when a real browser must run.',
  },
  {
    id: '03',
    title: 'Build in the open',
    body: 'Git for every change. Postman for requests. Keycloak when the product needs accounts and roles.',
  },
  {
    id: '04',
    title: 'Run it for real',
    body: 'Click the path a user would, then automate it. If it only works on my machine, it is not finished.',
  },
]
