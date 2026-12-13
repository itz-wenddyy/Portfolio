// ✿ your stuff lives here ✿
// anything left as '' shows up on the site as an empty "nothing here yet" spot,
// so just fill things in whenever.

// ---------- the bookshelf ----------
// status: 'reading' or 'read'
// color is the spine color (any css color)
export const BOOKS = [
  {
    id: 'current',
    title: '',
    author: '',
    status: 'reading',
    note: '',
    color: '#9db8dc',
  },
  {
    id: 'hp',
    title: 'harry potter',
    author: 'j.k. rowling',
    status: 'read',
    note: '',
    color: '#c9a7c7',
  },
  {
    id: 'past-1',
    title: '',
    author: '',
    status: 'read',
    note: '',
    color: '#a9cbb7',
  },
  {
    id: 'past-2',
    title: '',
    author: '',
    status: 'read',
    note: '',
    color: '#e8c3a1',
  },
];

// ---------- the trail map ----------
// x / y are where the pin sits on the map, in % (0 = left/top, 100 = right/bottom)
// set next: true for a hike you want to do
export const HIKES = [
  { id: 'hike-1', name: '', when: '', note: '', x: 18, y: 70 },
  { id: 'hike-2', name: '', when: '', note: '', x: 44, y: 42 },
  { id: 'hike-3', name: '', when: '', note: '', x: 66, y: 62 },
  { id: 'next', name: '', when: '', note: '', x: 82, y: 26, next: true },
];

// ---------- journal: little wins page ----------
export const JOURNAL = {
  wins: [
    { date: 'nov 2026', text: 'pros v. joes ctf at bsides delaware' },
    { date: '', text: '' },
  ],
  learned: [
    { date: '', text: '' },
  ],
};

// ---------- contact ----------
// resume: drop your pdf into the /public folder as resume.pdf, then set resume: '/resume.pdf'
export const CONTACT = {
  email: 'wendygg481@gmail.com',
  github: 'https://github.com/itz-wenddyy',
  linkedin: 'https://linkedin.com/in/wendy-gutierrez-290136279',
  resume: '',
};

// =====================================================
//  the cs stuff (everything below the room)
// =====================================================

export const SCHOOL = [
  {
    title: 'B.S. Computer Science',
    where: 'The City College of New York (CCNY)',
    when: 'class of 2027',
    note: '',
  },
];

// add dates in `when` like 'summer 2025' or '2023 – now'
export const WORK = [
  {
    title: 'Special Needs Student Assistant',
    where: 'James Madison High School',
    when: '',
    note: 'Supported students with different learning needs in the classroom.',
  },
  {
    title: 'Dog Walker',
    where: 'Brooklyn, NY',
    when: '',
    note: 'Kept a schedule across multiple clients.',
  },
  {
    title: 'Babysitter',
    where: 'Brooklyn, NY',
    when: '',
    note: 'Creative activities, homework help, and a lot of patience.',
  },
];

// ctfs, hackathons, clubs, workshops, certs...
export const EVENTS = [
  {
    title: 'Pros v. Joes CTF',
    where: 'BSides Delaware',
    when: 'nov 2026',
    note: 'Live network defense competition.',
  },
];

// each project gets its own page in the journal.
// image: put a screenshot in /public (like /farefit.png) and set image: '/farefit.png'
// details: a few short bullet points (optional)
export const PROJECTS = [
  {
    title: 'FareFit',
    blurb: 'AI nutrition + fitness app with barcode scanning, AI coaching, and meal tracking.',
    tech: ['React', 'TypeScript', 'Firebase', 'Gemini API', 'Vercel'],
    code: 'https://github.com/itz-wenddyy/FareFit',
    live: '',
    color: '#f2b8a2',
    image: '',
    details: [
      'meal + workout suggestions from the Gemini API',
      'Firebase Auth + Firestore for accounts',
      'progress dashboards',
    ],
  },
  {
    title: 'NYC weather + traffic pipeline',
    blurb: 'Pulls MTA and weather feeds from around the city into one place.',
    tech: [],
    code: 'https://github.com/itz-wenddyy/nyc-weather-traffic-pipeline',
    live: '',
    color: '#9fc3ea',
    image: '',
    details: [],
  },
  {
    title: 'Personal Finance Manager',
    blurb: 'Java app for budgets, expenses, and savings, with CSV import and reports.',
    tech: ['Java', 'OOP', 'CSV'],
    code: '',
    live: '',
    color: '#b9d6a8',
    image: '',
    details: ['CSV parsing + validation', 'budget predictions and reports', 'documented with Javadoc'],
  },
  {
    title: 'Cipher wheel',
    blurb: 'A little browser tool for playing with shift ciphers.',
    tech: [],
    code: 'https://github.com/itz-wenddyy',
    live: '',
    color: '#d7b8e0',
    image: '',
    details: [],
  },
  {
    title: 'This website',
    blurb: 'My reading room on the internet.',
    tech: ['React', 'Vite', 'GSAP', 'Lenis'],
    code: 'https://github.com/itz-wenddyy/Portfolio',
    live: '',
    color: '#f5d98a',
    image: '',
    details: [],
  },
];

export const SKILLS = [
  { label: 'code', items: ['Java', 'Python', 'JavaScript', 'React', 'TypeScript', 'HTML / CSS'] },
  { label: 'tools', items: ['Git + GitHub', 'VS Code', 'IntelliJ IDEA', 'Firebase', 'Vercel'] },
  { label: 'learning', items: ['cybersecurity', 'network defense', 'CTFs'] },
  { label: 'i speak', items: ['English', 'Spanish', 'Italian (a little)'] },
];

// the journal's chapters (the sticky tabs + the menu at the bottom)
export const CHAPTERS = [
  { id: 'wins', label: 'little wins', color: '#f5d98a' },
  { id: 'experience', label: 'experience', color: '#9fc3ea' },
  { id: 'projects', label: 'projects', color: '#f2b8a2' },
  { id: 'skills', label: 'skills', color: '#b9d6a8' },
  { id: 'say-hi', label: 'say hi', color: '#d7b8e0' },
];
