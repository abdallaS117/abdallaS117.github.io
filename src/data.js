// Everything shown on the site lives here, so it is easy to edit.
const BASE = import.meta.env.BASE_URL

export const profile = {
  name: 'Abdallah Samir',
  role: 'Mobile & Full-Stack Engineer',
  github: 'https://github.com/abdallaS117',
  email: 'abdallahsamirhussain@gmail.com',
  phone: '+20 121 135 8298',
  phoneRaw: '201211358298',
  linkedin: 'https://www.linkedin.com/in/abdalla-samir-a01421292',
  location: 'Cairo, Egypt',
  cv: BASE + 'cv/Abdalla_Samir_CV.pdf',
}

export const stats = [
  { value: 4, suffix: '', label: 'Full platforms' },
  { value: 6, suffix: '+', label: 'Industries' },
  { value: 100, suffix: '%', label: 'Arabic & RTL ready' },
]

export const stack = [
  'Flutter', 'Dart', 'React', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL', 'Firebase',
  'Bloc / Cubit', 'GetX', 'Clean Architecture', 'REST APIs', 'Payments', 'Maps',
  'Real-time chat', 'Push notifications', 'i18n · RTL',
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
    showcase: `${BASE}media/nakl_showcase.mp4`,
    showcasePoster: `${BASE}media/nakl_showcase.jpg`,
    logo: `${BASE}brand/nakl.png`,
    steps: [
      ['Publish', 'Truck type, cargo, weight, route and date'],
      ['Discover', 'Companies filter open loads across Egypt'],
      ['Hold & pay', 'A 10-minute hold, then a 100 EGP commission'],
      ['Connect', 'Call or WhatsApp the owner, load closes'],
    ],
    platforms: ['Flutter app', 'React dashboard', 'NestJS API'],
  },
  {
    id: 'lingora',
    name: 'Lingora',
    tagline: 'Teach yours. Learn theirs.',
    kicker: 'Language-exchange platform',
    accent: '#8b7dff',
    accent2: '#e35bd8',
    description:
      'Lingora pairs people who want to learn each other’s language. Learners find a partner, propose a swap, chat live and jump on a voice call; when they are ready, their partner scores their skills and signs a level certificate that lives on their profile. Rooms and study groups keep every language busy.',
    showcase: `${BASE}media/lingora.mp4`,
    showcasePoster: `${BASE}media/lingora.jpg`,
    video: `${BASE}media/lingora_phone.mp4`,
    poster: `${BASE}media/lingora_phone.jpg`,
    logo: `${BASE}brand/lingora.png`,
    goals: [
      ['Match', 'Partners who teach what you want to learn'],
      ['Swap', 'Propose an exchange; your partner accepts'],
      ['Talk', 'Real-time chat in both languages'],
      ['Call', 'One-tap voice calls over WebRTC'],
      ['Certify', 'Partners score skills and sign your level'],
      ['Gather', 'Rooms and study groups for every language'],
    ],
    platforms: ['Flutter app', 'React admin console', 'NestJS + Prisma API', 'Firebase realtime', 'WebRTC'],
  },
  {
    id: 'lamaa',
    name: 'Lamaa',
    arabic: 'لمعة',
    tagline: 'A sparkling car, without leaving home.',
    kicker: 'On-demand car wash',
    accent: '#38bdf8',
    accent2: '#0e9bc0',
    description:
      'Lamaa brings the car wash to the customer. Pick a wash, your car and extras, drop a pin, and the nearest free washer gets a countdown offer. Both sides follow every step live on the map, the washer sees their earnings, the customer rates the shine, and admins run it all from a live console.',
    showcase: `${BASE}media/lamaa.mp4`,
    showcasePoster: `${BASE}media/lamaa.jpg`,
    video: `${BASE}media/lamaa_phone.mp4`,
    poster: `${BASE}media/lamaa_phone.jpg`,
    logo: `${BASE}brand/lamaa.png`,
    goals: [
      ['Order', 'Wash type, car, add-ons and a pin on the map'],
      ['Dispatch', 'The nearest free washer gets the job'],
      ['Track', 'On the way, arrived, washing, done, live'],
      ['Earn', 'Washers see every pound after commission'],
      ['Rate', 'Stars and feedback after every wash'],
      ['Run', 'Live map, orders, prices and analytics'],
    ],
    platforms: ['Flutter customer + washer app', 'React admin console', 'NestJS + Prisma API', 'Maps', 'Arabic / English'],
  },
]

export const categories = ['All', 'Education', 'Health', 'Commerce', 'Lifestyle', 'Kids']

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
].map((a, i) => {
  const file = String(i + 1).padStart(2, '0') + '_' + {
    learning: 'learning_academy', 'teacher-platform': 'teacher_platform', 'teacher-assistant': 'teacher_assistant',
    'book-store': 'book_store', 'doctor-finder': 'doctor_finder', yoga: 'yoga_community', 'kids-world': 'kids_world',
    babysitter: 'babysitter_booking', 'card-agent': 'card_sales_agent', institute: 'institute_assistant',
  }[a.id]
  return { ...a, video: `${BASE}media/${file}.mp4`, poster: `${BASE}media/${file}.jpg` }
})
