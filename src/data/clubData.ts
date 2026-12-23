/**
 * Central editable content configuration for BASE FIT CLUB.
 * Replace placeholder pricing, testimonials, trainer photos, and social URLs
 * with verified club assets when ready.
 */

export const CLUB_IMAGES = {
  heroBarbell: '/src/assets/images/hero_athlete_barbell_1798008182188.jpg',
  gymInterior: '/src/assets/images/about_gym_interior_1798008184489.jpg',
  strengthPress: '/src/assets/images/program_strength_1798008182579.jpg',
  functionalRopes: '/src/assets/images/program_functional_1798008184654.jpg',
  personalTraining: '/src/assets/images/program_personal_training_1798008184537.jpg',
  ctaBarbell: '/src/assets/images/cta_club_atmosphere_1798008185506.jpg',
} as const;

export const BUSINESS_INFO = {
  name: 'BASE FIT CLUB',
  shortDescription:
    'A modern strength and conditioning club in Thudiyalur, Coimbatore built around discipline, focused coaching, and consistent personal progress.',
  addressLines: [
    '1st Floor, Back Side, Om Towers,',
    'Opposite Pazhamudir Nilayam,',
    'Near VG Hospital,',
    'Thudiyalur, Coimbatore,',
    'Tamil Nadu – 641034.',
  ],
  fullAddressSingleLine:
    '1st Floor, Back Side, Om Towers, Opposite Pazhamudir Nilayam, Near VG Hospital, Thudiyalur, Coimbatore, Tamil Nadu 641034',
  phoneDisplay: '+91 87788 40553',
  phoneHref: 'tel:+918778840553',
  whatsappNumber: '918778840553',
  email: 'basefitclub@gmail.com',
  emailHref: 'mailto:basefitclub@gmail.com',
  hours: [
    { days: 'Monday – Saturday', time: '5:30 AM – 9:00 PM' },
    { days: 'Sunday', time: '7:00 AM – 11:00 AM' },
  ],
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Om+Towers+Opposite+Pazhamudir+Nilayam+Near+VG+Hospital+Thudiyalur+Coimbatore+Tamil+Nadu+641034&t=&z=16&ie=UTF8&iwloc=&output=embed',
  mapsExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=Om+Towers+Opposite+Pazhamudir+Nilayam+Near+VG+Hospital+Thudiyalur+Coimbatore+Tamil+Nadu+641034',
  // Update these URLs with the club's official social media pages
  socialLinks: [
    { id: 'instagram', label: 'Instagram', href: '#contact', note: 'Update official Instagram URL' },
    { id: 'facebook', label: 'Facebook', href: '#contact', note: 'Update official Facebook URL' },
    { id: 'youtube', label: 'YouTube', href: '#contact', note: 'Update official YouTube URL' },
  ],
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
] as const;

export interface ProgramItem {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  detailDescription: string;
  focusAreas: string[];
  image?: string;
  imageAlt?: string;
  layout: 'wide' | 'tall' | 'standard';
  accentPattern: 'bars' | 'pulse' | 'grid' | 'ring';
}

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'strength-training',
    index: '01',
    title: 'Strength Training',
    shortDescription: 'Build strength, develop muscle and improve overall performance.',
    detailDescription:
      'Structured compound and accessory resistance sessions centered on clean lifting mechanics, progressive overload, and steady strength development inside our main training floor.',
    focusAreas: ['Free weights & barbells', 'Form-first progression', 'Full-body strength balance'],
    image: CLUB_IMAGES.strengthPress,
    imageAlt: 'Athlete performing an incline dumbbell press under low-key lighting',
    layout: 'wide',
    accentPattern: 'bars',
  },
  {
    id: 'weight-loss',
    index: '02',
    title: 'Weight Loss',
    shortDescription: 'Work towards your fitness goals through structured training and consistency.',
    detailDescription:
      'Sustainable fat-loss focused training combining resistance sessions, metabolic conditioning, and habit consistency designed for long-term body composition progress.',
    focusAreas: ['Consistent weekly routine', 'Active calorie expenditure', 'Strength retention while leaning out'],
    layout: 'standard',
    accentPattern: 'pulse',
  },
  {
    id: 'muscle-building',
    index: '03',
    title: 'Muscle Building',
    shortDescription: 'Focus on muscle development and progressive strength training.',
    detailDescription:
      'Hypertrophy-oriented training splits emphasizing controlled tempo, targeted volume, and recovery fundamentals so every training block builds purposeful lean mass.',
    focusAreas: ['Structured training splits', 'Controlled rep execution', 'Progressive resistance tracking'],
    layout: 'standard',
    accentPattern: 'grid',
  },
  {
    id: 'personal-training',
    index: '04',
    title: 'Personal Training',
    shortDescription: 'Get individual guidance and structured workout support.',
    detailDescription:
      'One-on-one coaching tailored around your starting level, schedule, and goals. Stay accountable with real-time technique cues and personalized session pacing.',
    focusAreas: ['Dedicated coach supervision', 'Goal-aligned programming', 'Live form feedback'],
    image: CLUB_IMAGES.personalTraining,
    imageAlt: 'Coach guiding an athlete through barbell squat form inside a dark gym',
    layout: 'wide',
    accentPattern: 'ring',
  },
  {
    id: 'cardio-training',
    index: '05',
    title: 'Cardio Training',
    shortDescription: 'Improve cardiovascular fitness, stamina and endurance.',
    detailDescription:
      'Targeted endurance and heart-rate conditioning sessions designed to build work capacity, sharpen recovery between sets, and support everyday energy.',
    focusAreas: ['Aerobic base building', 'Interval stamina drills', 'Active recovery sessions'],
    layout: 'standard',
    accentPattern: 'pulse',
  },
  {
    id: 'functional-training',
    index: '06',
    title: 'Functional Training',
    shortDescription: 'Improve movement, mobility, conditioning and everyday strength.',
    detailDescription:
      'Athletic movement-based workouts incorporating dynamic conditioning, core stability, and multi-planar strength to help your body move and perform with confidence.',
    focusAreas: ['Mobility & joint control', 'Core & rotational strength', 'Dynamic conditioning'],
    image: CLUB_IMAGES.functionalRopes,
    imageAlt: 'Athlete training intensely with heavy battle ropes in a dark conditioning room',
    layout: 'wide',
    accentPattern: 'bars',
  },
  {
    id: 'group-workouts',
    index: '07',
    title: 'Group Workouts',
    shortDescription: 'Train in a motivating environment alongside others.',
    detailDescription:
      'High-energy shared sessions that channel team accountability and collective momentum while adapting movements to suit different experience levels.',
    focusAreas: ['Shared energy & focus', 'Scalable intensity', 'Consistent session rhythm'],
    layout: 'standard',
    accentPattern: 'grid',
  },
  {
    id: 'nutrition-guidance',
    index: '08',
    title: 'Nutrition Guidance',
    shortDescription: 'Get guidance to support your fitness and nutrition goals.',
    detailDescription:
      'Practical daily eating guidance aligned with your training output to help fuel workouts, support muscle recovery, and reinforce steady progress.',
    focusAreas: ['Balanced meal structure', 'Training-day fueling basics', 'Practical sustainability'],
    layout: 'standard',
    accentPattern: 'ring',
  },
];

export const ABOUT_FEATURES = [
  {
    title: 'Expert Fitness Guidance',
    description: 'Attentive coaching support to help you train with proper form and clear direction.',
  },
  {
    title: 'Modern Training Environment',
    description: 'Focused dark-toned training floor designed to keep distraction out and effort in.',
  },
  {
    title: 'Personalized Fitness Support',
    description: 'Workouts adapted to your pace, comfort level, and individual training objectives.',
  },
  {
    title: 'Results-Driven Approach',
    description: 'Consistent habits, progressive effort, and steady tracking toward real milestones.',
  },
] as const;

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Trainer Guidance',
    description: 'Dedicated coaches available on the floor to guide technique, pacing, and safe progression.',
    icon: 'Compass' as const,
  },
  {
    number: '02',
    title: 'Goal-Focused Training',
    description: 'Structured routines tailored toward strength, fat loss, conditioning, or overall fitness.',
    icon: 'Target' as const,
  },
  {
    number: '03',
    title: 'Motivating Environment',
    description: 'A disciplined training atmosphere where focused effort and consistency set the standard.',
    icon: 'Flame' as const,
  },
  {
    number: '04',
    title: 'Fitness For Everyone',
    description: 'Welcoming to first-time lifters and experienced athletes building toward their next goal.',
    icon: 'Users' as const,
  },
] as const;

export interface TrainerProfile {
  id: string;
  name: string;
  role: string;
  initials: string;
  photoUrl?: string; // Add verified trainer photograph path here when supplied
}

export const TRAINERS: TrainerProfile[] = [
  {
    id: 'gopinath-sd',
    name: 'Gopinath S.D',
    role: 'Strength & Nutrition Trainer',
    initials: 'GS',
  },
  {
    id: 'suresh-kumar-sd',
    name: 'Suresh Kumar S.D',
    role: 'Strength & Functional Trainer',
    initials: 'SK',
  },
  {
    id: 'm-naveen-kumar',
    name: 'M. Naveen Kumar',
    role: 'Fitness Trainer',
    initials: 'NK',
  },
  {
    id: 'yasmin',
    name: 'Yasmin',
    role: 'Floor & Strength Trainer',
    initials: 'YA',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  alt: string;
  aspectClass: string;
  spanClass: string;
}

/**
 * Six distinct representative photographs — zero duplicates inside the gallery.
 * Swap these paths with authentic on-site BASE FIT CLUB photography when ready.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-interior',
    title: 'Main Training Floor',
    category: 'Gym Interior',
    image: CLUB_IMAGES.gymInterior,
    alt: 'Dark modern gym interior with rows of matte black power racks and chrome dumbbells',
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-2 lg:col-span-2 lg:row-span-2',
  },
  {
    id: 'gal-strength',
    title: 'Heavy Barbell Focus',
    category: 'Strength Training',
    image: CLUB_IMAGES.heroBarbell,
    alt: 'Athlete setting up for a barbell deadlift with chalk dust illuminated by overhead lights',
    aspectClass: 'aspect-[16/10]',
    spanClass: 'lg:col-span-1',
  },
  {
    id: 'gal-weights',
    title: 'Progressive Iron Work',
    category: 'Weight Training',
    image: CLUB_IMAGES.strengthPress,
    alt: 'Athlete performing an incline dumbbell press under focused side lighting',
    aspectClass: 'aspect-[4/3]',
    spanClass: 'lg:col-span-1',
  },
  {
    id: 'gal-conditioning',
    title: 'Cardio & Conditioning Zone',
    category: 'Functional & Cardio',
    image: CLUB_IMAGES.functionalRopes,
    alt: 'High-intensity battle ropes training inside a dark athletic conditioning area',
    aspectClass: 'aspect-[4/3]',
    spanClass: 'lg:col-span-1',
  },
  {
    id: 'gal-coaching',
    title: 'One-on-One Coaching',
    category: 'Trainer Sessions',
    image: CLUB_IMAGES.personalTraining,
    alt: 'Coach supervising an athlete performing a barbell back squat',
    aspectClass: 'aspect-[4/3]',
    spanClass: 'lg:col-span-1',
  },
  {
    id: 'gal-atmosphere',
    title: 'The Lifting Platform',
    category: 'Fitness Lifestyle',
    image: CLUB_IMAGES.ctaBarbell,
    alt: 'Loaded Olympic barbell dusted with white chalk on a dark lifting platform',
    aspectClass: 'aspect-[16/9]',
    spanClass: 'md:col-span-2 lg:col-span-2',
  },
];

export interface MembershipPlan {
  id: string;
  name: string;
  tagline: string;
  pricePlaceholder: string;
  durationPlaceholder: string;
  highlighted?: boolean;
  benefits: string[];
}

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'basic',
    name: 'BASIC',
    tagline: 'Essential gym floor access placeholder',
    pricePlaceholder: '₹ [Price Pending]',
    durationPlaceholder: '[Duration — e.g. Monthly / Quarterly]',
    benefits: [
      '[Placeholder Benefit 01 — Confirm floor access hours]',
      '[Placeholder Benefit 02 — Confirm equipment access]',
      '[Placeholder Benefit 03 — Confirm initial orientation]',
      '[Placeholder Benefit 04 — Add verified inclusion]',
    ],
  },
  {
    id: 'pro',
    name: 'PRO',
    tagline: 'Recommended structured training tier placeholder',
    pricePlaceholder: '₹ [Price Pending]',
    durationPlaceholder: '[Duration — e.g. Quarterly / Half-Yearly]',
    highlighted: true,
    benefits: [
      '[Placeholder Benefit 01 — Confirm full training access]',
      '[Placeholder Benefit 02 — Confirm workout plan support]',
      '[Placeholder Benefit 03 — Confirm coach check-ins]',
      '[Placeholder Benefit 04 — Confirm nutrition guidance scope]',
      '[Placeholder Benefit 05 — Add verified inclusion]',
    ],
  },
  {
    id: 'elite',
    name: 'ELITE',
    tagline: 'Dedicated coaching & custom support placeholder',
    pricePlaceholder: '₹ [Price Pending]',
    durationPlaceholder: '[Duration — e.g. Half-Yearly / Annual]',
    benefits: [
      '[Placeholder Benefit 01 — Confirm personal training sessions]',
      '[Placeholder Benefit 02 — Confirm tailored nutrition support]',
      '[Placeholder Benefit 03 — Confirm progress tracking cadence]',
      '[Placeholder Benefit 04 — Add verified inclusion]',
    ],
  },
];

export interface TestimonialPlaceholder {
  id: string;
  quote: string;
  authorPlaceholder: string;
  metaPlaceholder: string;
}

export const TESTIMONIAL_PLACEHOLDERS: TestimonialPlaceholder[] = [
  {
    id: 'slot-1',
    quote:
      'Placeholder testimonial slot. Replace this text with a verified member review describing their training experience, coach support, and progress at Base Fit Club.',
    authorPlaceholder: '[Member Name — Verified Review Pending]',
    metaPlaceholder: 'Sample Slot 01 · Program / Duration Placeholder',
  },
  {
    id: 'slot-2',
    quote:
      'Placeholder testimonial slot. Insert an authentic quote from a current or former member once permission and verified details have been collected by the club.',
    authorPlaceholder: '[Member Name — Verified Review Pending]',
    metaPlaceholder: 'Sample Slot 02 · Program / Duration Placeholder',
  },
  {
    id: 'slot-3',
    quote:
      'Placeholder testimonial slot. Use this space to showcase real member feedback about the training environment, consistency, and guidance in Thudiyalur.',
    authorPlaceholder: '[Member Name — Verified Review Pending]',
    metaPlaceholder: 'Sample Slot 03 · Program / Duration Placeholder',
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
