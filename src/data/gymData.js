export const GYM_INFO = {
  name: 'CORE FIT',
  tagline: 'Gym & Fitness Center — For Gents & Ladies',
  address: 'S1/307, Begum Khursheed Road, Malir / Saudabad, Karachi',
  phone: '+92 3700 119895',
  email: 'info@corefitkarachi.pk',
  hours: {
    gents: '6:00 AM – 11:00 AM  |  5:00 PM – 12:00 AM',
    ladies: '11:00 AM – 5:00 PM (Dedicated Female Staff & Privacy Wing)',
  },
};

export const HERO_STATS = [
  { label: 'Active Members', value: 1250, suffix: '+' },
  { label: 'Sq. Ft. Training Floor', value: 14000, suffix: '' },
  { label: 'Certified Coaches', value: 16, suffix: '+' },
  { label: 'Weekly Group Classes', value: 42, suffix: '' },
];

export const ZONES = {
  gents: {
    title: 'Gents Power & Iron Wing',
    badge: 'STRENGTH • HYPERTROPHY • COMBAT',
    timing: '6:00 AM – 11:00 AM & 5:00 PM – 12:00 AM',
    description:
      'Equipped with Olympic competition racks, calibrated plates, heavy dumbbell banks up to 60 kg, cable crossovers, and a dedicated turf sled track built for serious strength and athletic conditioning.',
    highlights: [
      'Olympic Squat Racks & Deadlift Platforms',
      'Plate-Loaded Hammer & Isolation Machines',
      'Heavy Bag Boxing & Conditioning Turf',
      'Dedicated Locker Room & Protein Bar Access',
    ],
  },
  ladies: {
    title: 'Ladies Exclusive Fitness Wing',
    badge: 'PRIVACY-FIRST • FEMALE COACHES • TONING',
    timing: '11:00 AM – 5:00 PM (100% Ladies-Only Access)',
    description:
      'A completely private, comfortable, high-energy training environment led exclusively by certified female trainers. Designed for fat loss, glute & core sculpting, functional HIIT, and confident strength building.',
    highlights: [
      '100% Female Trainers & Floor Supervisors',
      'Cardio Theater, Treadmills & Ellipticals',
      'Glute Builder, Functional & Core Studio',
      'Private Changing Suites & Diet Consultations',
    ],
  },
};

export const PROGRAMS = [
  {
    id: 'strength',
    title: 'Strength & Hypertrophy',
    tag: 'Gents & Ladies',
    duration: '60 Min',
    intensity: 'High',
    calories: '480–650 kcal',
    image: '/images/gents-zone.jpg',
    summary:
      'Progressive overload barbell and machine programming designed to pack on lean muscle and skyrocket raw strength.',
    split: ['Day 1: Push & Chest Power', 'Day 2: Pull & Posterior Chain', 'Day 3: Legs & Core'],
  },
  {
    id: 'fatloss',
    title: 'Metabolic Fat Burn (HIIT)',
    tag: 'Ladies Favorite',
    duration: '45 Min',
    intensity: 'Extreme',
    calories: '600–800 kcal',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80',
    summary:
      'High-energy interval circuits combining battle ropes, kettlebells, sled pushes, and treadmill sprints for rapid fat loss.',
    split: ['40s All-Out Work', '20s Active Recovery', '4 Rounds Full-Body Torch'],
  },
  {
    id: 'boxing',
    title: 'Combat & Bag Conditioning',
    tag: 'All Levels',
    duration: '50 Min',
    intensity: 'High',
    calories: '550–750 kcal',
    image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=900&q=80',
    summary:
      'Sharp footwork, heavy-bag combinations, and core-crushing conditioning drills to build stamina and stress relief.',
    split: ['Shadow & Footwork Warmup', '6x3 Min Heavy Bag Rounds', 'Core Finisher'],
  },
  {
    id: 'glutes-core',
    title: 'Core & Sculpt Studio',
    tag: 'Ladies Wing',
    duration: '50 Min',
    intensity: 'Moderate-High',
    calories: '400–520 kcal',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80',
    summary:
      'Targeted lower-body, posture, and core sculpting using resistance bands, hip-thrust stations, and controlled tempo work.',
    split: ['Glute Activation', 'Compound Lower Body', 'Deep Core & Mobility'],
  },
  {
    id: 'personal',
    title: '1-on-1 Transformation',
    tag: 'VIP Coaching',
    duration: 'Custom',
    intensity: 'Tailored',
    calories: 'Goal-Based',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=80',
    summary:
      'Dedicated coach, customized Pakistani macro-friendly meal plans, weekly body-composition check-ins, and form mastery.',
    split: ['Bi-Weekly InBody Scan', 'Custom Diet Plan', 'Direct WhatsApp Check-ins'],
  },
  {
    id: 'mobility',
    title: 'Athletic Mobility & Recovery',
    tag: 'Gents & Ladies',
    duration: '40 Min',
    intensity: 'Low-Moderate',
    calories: '250–340 kcal',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80',
    summary:
      'Joint decompression, myofascial release, and dynamic flexibility sessions to keep you lifting pain-free year-round.',
    split: ['Thoracic & Hip Mobility', 'Core Stability', 'Guided Stretching'],
  },
];

export const TRAINERS = [
  {
    id: 1,
    name: 'Coach Hamza Tariq',
    role: 'Head Strength & Physique Coach',
    wing: 'Gents Wing',
    experience: '8+ Years',
    specialty: 'Powerlifting & Natural Hypertrophy',
    certifications: 'ACE Certified • Sports Nutrition',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=800&q=80',
    initials: 'HT',
  },
  {
    id: 2,
    name: 'Coach Ayesha Siddiqui',
    role: 'Lead Ladies Transformation Coach',
    wing: 'Ladies Wing',
    experience: '7+ Years',
    specialty: 'Fat Loss, PCOS Fitness & Glute Sculpt',
    certifications: 'NASM-CPT • Female Pre/Post Natal',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=800&q=80',
    initials: 'AS',
  },
  {
    id: 3,
    name: 'Coach Bilal Qureshi',
    role: 'HIIT & Combat Conditioning',
    wing: 'Gents Wing',
    experience: '6+ Years',
    specialty: 'Boxing Conditioning & Athletic Speed',
    certifications: 'ISSA Strength & Conditioning',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80',
    initials: 'BQ',
  },
  {
    id: 4,
    name: 'Coach Mahnoor Khan',
    role: 'Core, Mobility & Functional Coach',
    wing: 'Ladies Wing',
    experience: '5+ Years',
    specialty: 'Core Strength, Toning & Posture',
    certifications: 'Certified Functional Trainer',
    image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=800&q=80',
    initials: 'MK',
  },
];

export const SCHEDULE = [
  { time: '06:30 AM', class: 'Morning Iron & Strength', wing: 'Gents', coach: 'Hamza Tariq', day: 'Mon / Wed / Fri' },
  { time: '08:00 AM', class: 'Boxing & Metabolic Burn', wing: 'Gents', coach: 'Bilal Qureshi', day: 'Tue / Thu / Sat' },
  { time: '11:30 AM', class: 'Ladies Fat-Burn HIIT', wing: 'Ladies', coach: 'Ayesha Siddiqui', day: 'Mon – Fri' },
  { time: '01:00 PM', class: 'Core & Glute Sculpt', wing: 'Ladies', coach: 'Mahnoor Khan', day: 'Mon / Wed / Fri' },
  { time: '03:30 PM', class: 'Ladies Beginner Strength', wing: 'Ladies', coach: 'Ayesha Siddiqui', day: 'Tue / Thu / Sat' },
  { time: '06:30 PM', class: 'Evening Hypertrophy Club', wing: 'Gents', coach: 'Hamza Tariq', day: 'Mon – Sat' },
  { time: '08:30 PM', class: 'Turf Conditioning & Sleds', wing: 'Gents', coach: 'Bilal Qureshi', day: 'Mon / Wed / Fri' },
];

export const PRICING_PLANS = [
  {
    id: 'starter',
    name: 'CORE ACCESS',
    badge: 'Best for Beginners',
    monthly: 4500,
    quarterly: 12000,
    annual: 42000,
    features: [
      'Full Gym Floor & Cardio Access',
      'Separate Gents & Ladies Timings',
      'Locker & Shower Facilities',
      '1 Initial Fitness Assessment',
    ],
    featured: false,
  },
  {
    id: 'pro',
    name: 'PRO IGNITE',
    badge: 'Most Popular',
    monthly: 7000,
    quarterly: 18500,
    annual: 66000,
    features: [
      'Everything in Core Access',
      'Unlimited HIIT, Boxing & Core Classes',
      'Customized Monthly Diet & Macro Guide',
      'Bi-Weekly Progress & Body Check-in',
      'Guest Pass (2x / Month)',
    ],
    featured: true,
  },
  {
    id: 'vip',
    name: 'ELITE 1-ON-1',
    badge: 'Maximum Results',
    monthly: 15000,
    quarterly: 40000,
    annual: 145000,
    features: [
      'Dedicated Personal Trainer (16 Sessions/mo)',
      'Tailored Pakistani Meal & Supplement Plan',
      'Priority Coach Scheduling',
      'Weekly Body Composition Tracking',
      'Complimentary CoreFit Shaker & Tee',
    ],
    featured: false,
  },
];

export const TRANSFORMATIONS = [
  {
    name: 'Zainab R.',
    wing: 'Ladies Wing',
    result: '-14 kg in 16 Weeks',
    quote:
      'The Ladies-only hours and Coach Ayesha made me feel completely comfortable from day one. Best gym in Malir!',
  },
  {
    name: 'Usman A.',
    wing: 'Gents Wing',
    result: '+8 kg Lean Muscle',
    quote:
      'Clean machines, heavy weights, zero ego, and trainers who actually correct your form. CoreFit is unmatched.',
  },
  {
    name: 'Saad & Hira',
    wing: 'Couple Members',
    result: 'Combined -21 kg',
    quote:
      'We love that both Gents and Ladies get dedicated, well-managed shifts with modern equipment and high energy.',
  },
];

export const FACILITY_SLIDES = [
  {
    title: 'GENTS POWER & IRON FLOOR',
    subtitle: 'Olympic squat racks, calibrated plates & heavy dumbbell banks up to 60 kg.',
    badge: 'GENTS SHIFT: 6AM–11AM • 5PM–12AM',
    image: '/images/gents-zone.jpg',
  },
  {
    title: 'LADIES EXCLUSIVE STUDIO',
    subtitle: '100% privacy-first floor with certified female coaches, cardio theater & glute studio.',
    badge: 'LADIES ONLY: 11AM–5PM DAILY',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'BOXING & HIIT TURF ARENA',
    subtitle: 'Heavy punching bags, battle ropes, sled track & metabolic conditioning.',
    badge: 'HIGH-VOLTAGE CONDITIONING',
    image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'CARDIO & PERFORMANCE DECK',
    subtitle: 'Commercial treadmills, stairmasters, rowers & heart-rate zone training.',
    badge: 'ENDURANCE & FAT BURN',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80',
  },
];

export const FLOWING_ZONES = [
  {
    title: 'OLYMPIC STRENGTH BAY',
    tag: 'Powerlifting & Hypertrophy',
    image: '/images/gents-zone.jpg',
    description:
      'Competition-grade barbells, deadlift platforms, and plate-loaded isolation machines built for progressive overload.',
  },
  {
    title: 'LADIES PRIVATE STUDIO',
    tag: 'Female Coaches • 11AM–5PM',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80',
    description:
      'Dedicated ladies-only training hours with 100% female floor staff, glute & core stations, and private changing suites.',
  },
  {
    title: 'COMBAT & TURF TRACK',
    tag: 'Boxing • Sleds • Battle Ropes',
    image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=1200&q=80',
    description:
      '20-meter conditioning turf, heavy bags, kettlebells, and plyo boxes for explosive athletic stamina.',
  },
  {
    title: 'FUEL & RECOVERY BAR',
    tag: 'Shakes • Electros • InBody',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80',
    description:
      'Post-workout whey shakes, hydration boosters, and bi-weekly body composition check-ins with your coach.',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Are Gents and Ladies timings completely separate?',
    a: 'Yes! Ladies have exclusive, 100% private access from 11:00 AM to 5:00 PM daily with certified female trainers. Gents train from 6:00 AM – 11:00 AM and 5:00 PM – 12:00 AM.',
  },
  {
    q: 'Can beginners join without prior gym experience?',
    a: 'Absolutely. Every new member receives an onboarding orientation, posture & form check, and a starter workout split tailored to their fitness level.',
  },
  {
    q: 'Does the CoreFit AI Agent support Urdu, Roman Urdu & medical conditions?',
    a: 'Yes! You can chat in English, Urdu, Roman Urdu, Arabic, Hindi, or Spanish, and switch between multiple user profiles for conditions like PCOS, Diabetes, Hypertension, or Knee-Friendly workouts.',
  },
  {
    q: 'Where is CoreFit located in Karachi?',
    a: 'We are located at S1/307, Begum Khursheed Road, Malir / Saudabad, Karachi. Call or WhatsApp +92 3700 119895 to book a free gym tour.',
  },
];

export const INITIAL_ADMIN_MEMBERS = [
  { id: 'm1', name: 'Hamza Tariq', email: 'hamza@corefit.pk', password: '123', wing: 'Gents', plan: 'PRO IGNITE', status: 'Active', role: 'member' },
  { id: 'm2', name: 'Ayesha Khan', email: 'ayesha@corefit.pk', password: '123', wing: 'Ladies', plan: 'ELITE 1-ON-1', status: 'Active', role: 'member' },
  { id: 'm3', name: 'Bilal Ahmed', email: 'bilal@corefit.pk', password: '123', wing: 'Gents', plan: 'CORE ACCESS', status: 'Active', role: 'member' },
  { id: 'm4', name: 'Zainab Raza', email: 'zainab@corefit.pk', password: '123', wing: 'Ladies', plan: 'PRO IGNITE', status: 'Paused', role: 'member' },
];

export const INITIAL_TRIALS = [
  { id: 't1', name: 'Saad Mahmood', phone: '0312-8849201', wing: 'Gents Wing', interest: '3-Day Free Trial Pass', status: 'Pending' },
  { id: 't2', name: 'Hira Fatima', phone: '0333-2190445', wing: 'Ladies Wing', interest: 'Ladies Fat-Burn HIIT', status: 'Approved' },
];
