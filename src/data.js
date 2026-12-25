// Everything shown on the site lives here, so it is easy to edit.
const BASE = import.meta.env.BASE_URL

export const profile = {
  name: 'Abdallah Samir',
  role: 'Mobile & Full-Stack Engineer',
  github: 'https://github.com/abdallaS117',
}

export const stats = [
  { value: 13, suffix: '', label: 'Apps shipped' },
  { value: 2, suffix: '', label: 'Full platforms' },
  { value: 6, suffix: '+', label: 'Industries' },
  { value: 100, suffix: '%', label: 'Arabic & RTL ready' },
]

export const stack = [
  'Flutter', 'Dart', 'React', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL', 'Firebase',
  'Bloc / Cubit', 'GetX', 'Clean Architecture', 'REST APIs', 'Payments', 'Maps',
  'Real-time chat', 'Push notifications', 'Impeller shaders', 'i18n · RTL',
]

export const featured = [
  {
    id: 'guidenia',
    name: 'Guidenia',
    tagline: 'Your personal Egypt guide.',
    kicker: 'Travel-tech platform',
    description:
      'A complete tourism platform that matches travellers with verified local guides. Travellers explore Egypt in 360°, design a trip day by day and get a price; guides accept, chat and run the trip; the operations team watches every day of every trip from one console.',
    video: `${BASE}media/guidenia.mp4`,
    poster: `${BASE}media/guidenia.jpg`,
    logo: `${BASE}brand/guidenia.webp`,
    shots: [
      `${BASE}brand/guidenia_2_home.webp`,
      `${BASE}brand/guidenia_1_destination.webp`,
      `${BASE}brand/guidenia_3_signin.webp`,
    ],
    goals: [
      ['Discover', '360° tours, galleries, opening hours and fees'],
      ['Design', 'Pick days, build the plan, get a smart price'],
      ['Match', 'Verified guides review and accept trips'],
      ['Connect', 'In-app chat and calls, no number swap'],
      ['Protect', 'Nightly check-ins and instant alerts'],
      ['Operate', 'Admin console for the whole operation'],
    ],
    platforms: ['Flutter app', 'React admin console', 'NestJS + Prisma API'],
  },
  {
    id: 'nakl',
    name: 'Nakl',
    arabic: 'نقل',
    tagline: 'Heavy transport, booked in minutes.',
    kicker: 'Logistics marketplace',
    description:
      'Nakl connects shipment owners with heavy-transport companies. Owners publish a load for free; companies browse open shipments, hold one, pay a small commission and instantly unlock the owner’s contact. First payment wins, so every load gets exactly one carrier.',
    video: `${BASE}media/nakl.mp4`,
    poster: `${BASE}media/nakl.jpg`,
    logo: `${BASE}brand/nakl.png`,
    steps: [
      ['Publish', 'Truck type, cargo, weight, route and date'],
      ['Discover', 'Companies filter open loads across Egypt'],
      ['Hold & pay', 'A 10-minute hold, then a 100 EGP commission'],
      ['Connect', 'Call or WhatsApp the owner, load closes'],
    ],
    platforms: ['Flutter app', 'React dashboard', 'NestJS API'],
  },
]

export const categories = ['All', 'Education', 'Health', 'Commerce', 'Lifestyle', 'Kids', 'UI']

export const apps = [
  {
    id: 'learning', name: 'Learning Academy', cat: 'Education', accent: '#7c5cff',
    blurb: 'Online academy with courses, video lessons, exams and progress tracking.',
    tags: ['Flutter', 'Video player', 'Exams'],
  },
  {
    id: 'teacher-platform', name: 'Teacher Platform', cat: 'Education', accent: '#22c3ee',
    blurb: 'A teacher’s own learning app: subscriptions, lessons, quizzes and results.',
    tags: ['Flutter', 'Subscriptions', 'Quizzes'],
  },
  {
    id: 'teacher-assistant', name: 'Teacher Assistant', cat: 'Education', accent: '#10b981',
    blurb: 'Tools for teachers to run classes, follow students and manage content.',
    tags: ['Flutter', 'Dashboards', 'Roles'],
  },
  {
    id: 'book-store', name: 'Book Store', cat: 'Commerce', accent: '#f59e0b',
    blurb: 'Bookstore catalog with categories, rich product pages and offers.',
    tags: ['Flutter', 'Catalog', 'Search'],
  },
  {
    id: 'doctor-finder', name: 'Doctor Finder', cat: 'Health', accent: '#06b6d4',
    blurb: 'Book a doctor home visit, pay online and follow the visit step by step.',
    tags: ['Flutter', 'Payments', 'Live status'],
  },
  {
    id: 'yoga', name: 'Yoga Community', cat: 'Lifestyle', accent: '#ec4899',
    blurb: 'Discover yoga sessions, book a spot and join a mindful community.',
    tags: ['Flutter', 'Bookings', 'Community'],
  },
  {
    id: 'kids-world', name: 'Kids World', cat: 'Kids', accent: '#f97316', landscape: true,
    blurb: 'Playful learning world for children: a level map, stories and videos.',
    tags: ['Flutter', 'Landscape', 'Gamified'],
  },
  {
    id: 'babysitter', name: 'Babysitter Booking', cat: 'Kids', accent: '#f43f5e',
    blurb: 'Book trusted babysitters by the hour or the day, with packages and events.',
    tags: ['Flutter', 'OTP login', 'Packages'],
  },
  {
    id: 'card-agent', name: 'Card Sales Agent', cat: 'Commerce', accent: '#3b82f6',
    blurb: 'Field sales app for subscription cards: orders, delivery tracking, stock.',
    tags: ['Flutter', 'Orders', 'Delivery'],
  },
  {
    id: 'institute', name: 'Institute Assistant', cat: 'Education', accent: '#eab308',
    blurb: 'Scan an exam QR, review answer sheets and upload the grading in seconds.',
    tags: ['Flutter', 'QR scanner', 'Uploads'],
  },
  {
    id: 'glass', name: 'Glass UI Demo', cat: 'UI', accent: '#a78bfa',
    blurb: 'Liquid-glass effects rendered with custom shaders: blend, blur, refraction.',
    tags: ['Flutter', 'Shaders', 'Impeller'],
  },
].map((a, i) => {
  const file = String(i + 1).padStart(2, '0') + '_' + {
    learning: 'learning_academy', 'teacher-platform': 'teacher_platform', 'teacher-assistant': 'teacher_assistant',
    'book-store': 'book_store', 'doctor-finder': 'doctor_finder', yoga: 'yoga_community', 'kids-world': 'kids_world',
    babysitter: 'babysitter_booking', 'card-agent': 'card_sales_agent', institute: 'institute_assistant', glass: 'glass_ui_demo',
  }[a.id]
  return { ...a, video: `${BASE}media/${file}.mp4`, poster: `${BASE}media/${file}.jpg` }
})
