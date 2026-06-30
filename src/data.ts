import { Program, MembershipPlan, Trainer, TransformationStory, Testimonial, GalleryItem } from './types';

export const PROGRAMS: Program[] = [
  {
    id: 'fat-loss',
    title: 'Elite Body Recomposition',
    description: 'High-intensity metabolic conditioning fused with luxury coaching to torch fat while retaining dense, sculpted athletic muscle.',
    duration: '12 Weeks',
    intensity: 'Advanced',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
    features: ['High-Metabolic Intervals', 'Personalized Heart-Rate Tracking', 'InBody Composition Analysis', 'Post-Workout Fuel Shakes']
  },
  {
    id: 'muscle-building',
    title: 'Titan Hypertrophy',
    description: 'Scientific hypertrophy protocols designed for maximum muscle volume, strength development, and powerful aesthetics.',
    duration: '16 Weeks',
    intensity: 'Elite',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800',
    features: ['Progressive Overload Tracking', 'Myofibrillar Hypertrophy focus', 'Bio-mechanically Optimized Lifting', 'Targeted Supplement Protocols']
  },
  {
    id: 'strength-training',
    title: 'Championship Powerlifting',
    description: 'Develop raw, uncompromising human power. Perfect your squat, bench, and deadlift under elite supervision.',
    duration: '10 Weeks',
    intensity: 'Elite',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800',
    features: ['Olympic Platform Training', 'Barbell Velocity Tracking', 'Central Nervous System Recovery', 'Mobility & Joint Care Therapy']
  },
  {
    id: 'personal-training',
    title: '1-on-1 Bespoke Coaching',
    description: 'The ultimate bespoke fitness journey. An elite personal trainer customizes every breath, rep, and meal for your specific genetic makeup.',
    duration: 'Continuous',
    intensity: 'Intermediate',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800',
    features: ['Private Workout Chambers', 'Genetic Lifestyle Profiling', '24/7 Coach Communication', 'Custom Dynamic Biomechanics']
  },
  {
    id: 'nutrition-coaching',
    title: 'Titan Metabolic Nutrition',
    description: 'Chef-curated macro blueprints, luxury supplement guidelines, and clinical blood marker analysis to unlock infinite cellular performance.',
    duration: 'Continuous',
    intensity: 'Beginner',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800',
    features: ['Bespoke Meal Blueprinting', 'Daily Macro Validation', 'Hormonal and Health Optimization', 'Weekly Adjustments & Auditing']
  }
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'starter',
    name: 'Titan Starter',
    priceMonthly: 3500,
    priceAnnual: 30000,
    description: 'Access to Madurai\'s finest strength floor and high-performance group classes.',
    features: [
      'Access to Titan Elite Strength Arena (5 AM - 10 PM)',
      'State-of-the-art Biostrength® machines',
      'Luxury locker rooms & steam sauna access',
      '2 InBody Composition Analyses per quarter',
      'Complimentary valet parking at our Madurai facility',
      'Elite High-Intensity Interval classes'
    ],
    ctaText: 'Access Strength Arena',
    popular: false
  },
  {
    id: 'pro',
    name: 'Titan Pro',
    priceMonthly: 6000,
    priceAnnual: 55000,
    badge: 'Most Popular',
    description: 'Our signature tier including elite group coaching, personalized plans, and premium amenities.',
    features: [
      'Full Starter access with unlimited hours (24/7 Keycard)',
      '1 Custom Nutrition & Workout Blueprint per month',
      '4 Private Elite Trainer check-ins per month',
      'Priority access to premium specialized workshops',
      'Complimentary pre-workout and protein shake daily',
      'Premium towel & private luxury shower service',
      '1 Recovery Lounge session (Cryotherapy/Massage) per week'
    ],
    ctaText: 'Unlock Elite Performance',
    popular: true
  },
  {
    id: 'elite',
    name: 'Titan Elite Club',
    priceMonthly: 12500,
    priceAnnual: 110000,
    badge: 'Celebrity Tier',
    description: 'Uncompromising wellness for celebrities, athletes, and executives seeking flawless results.',
    features: [
      'Unlimited 24/7 Access with Dedicated Private Lounge',
      'Bespoke 1-on-1 Personal Coaching (3 sessions/week)',
      'Daily custom macro meal delivery blueprinting',
      'Unlimited Cryotherapy, Infrared Sauna & Hyperbaric Oxygen Therapy',
      'Private biometric medical checkups & blood analysis planning',
      'Private VIP Entry & Dedicated Elite Concierge',
      'Guest privileges (Bring 1 VIP guest per visit free)'
    ],
    ctaText: 'Apply for Elite Access',
    popular: false
  }
];

export const TRAINERS: Trainer[] = [
  {
    id: 'vikram',
    name: 'Vikram Rathore',
    role: 'Head of Human Performance & Strength',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=600',
    bio: 'Former Indian national athletics conditioning coach. Over 12 years transforming film stars, business tycoons, and national cricketers.',
    certifications: ['CSCS (Strength & Conditioning)', 'NASM-PES', 'IKFF Master Kettlebell Instructor'],
    experience: '12+ Years',
    specialty: 'Powerlifting, Hypertrophy & Athletic Speed'
  },
  {
    id: 'ananya',
    name: 'Ananya Sharma',
    role: 'Director of Metabolic Fitness & Biomechanics',
    image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=600',
    bio: 'Biomechanics specialist with a passion for metabolic transformation and high-performance fat loss. Known for her scientific posture adjustments.',
    certifications: ['M.Sc. Kinesiology', 'ACE Certified Personal Trainer', 'Precision Nutrition Level 2'],
    experience: '8 Years',
    specialty: 'Body Recomposition, Functional Mobility & Hormonal Balance'
  },
  {
    id: 'kabir',
    name: 'Kabir Sen',
    role: 'Elite Combat Conditioning Specialist',
    image: 'https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?auto=format&fit=crop&q=80&w=600',
    bio: 'Ex-Military Physical Training Instructor. Kabir brings tactical conditioning, heavy-duty metabolic conditioning, and bulletproof mindset training.',
    certifications: ['Ex-Army PT Instructor', 'CrossFit Level 3', 'Krav Maga Certified'],
    experience: '10 Years',
    specialty: 'High-Intensity Athletic Drills, Bodyweight Mastery & Core Power'
  }
];

export const TRANSFORMATION_STORIES: TransformationStory[] = [
  {
    id: 'story-1',
    name: 'Rohan Krishnan',
    age: 34,
    achievement: 'Lost 22 kg & Gained 6 kg Muscle',
    beforeImg: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=400',
    afterImg: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400',
    beforeStats: '98 kg / 28% Body Fat',
    afterStats: '76 kg / 11% Body Fat',
    duration: '16 Weeks',
    quote: 'Titan Elite is not just a gym; it is a biohacking temple. The trainers engineered my routines and nutrition with absolute surgical precision.'
  },
  {
    id: 'story-2',
    name: 'Dr. Priya Sundaram',
    age: 29,
    achievement: 'Cured Chronic Back Pain & Gained 50kg Squat Max',
    beforeImg: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=400',
    afterImg: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=400',
    beforeStats: 'Weak Core / Severe L5-S1 Pain',
    afterStats: 'Pain-Free / Athlete Mobility Level',
    duration: '24 Weeks',
    quote: 'As a surgeon, I appreciate biomechanical science. Ananya reconstructed my posture and movement. I have never felt more powerful.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Senthil Kumar',
    role: 'Managing Director, Madurai Textile Mills',
    rating: 5,
    text: 'For someone with a chaotic schedule, Titan Pro is a lifesaver. Valet is seamless, the protein shakes are custom-balanced, and the 24/7 keycard lets me lift at midnight in complete peace. Truly international standard right here in Madurai.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    tag: 'Titan Pro Member'
  },
  {
    id: 'test-2',
    name: 'Meera Vijay',
    role: 'Lifestyle Blogger & Entrepreneur',
    rating: 5,
    text: 'The luxury vibe here is unmatched. Extremely clean, pristine scent, highly educated trainers, and state-of-the-art Italian equipment. No crowded benches, just premium energy. The recovery infrared sauna is an absolute dream.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    tag: 'Titan Elite Member'
  },
  {
    id: 'test-3',
    name: 'Arjun Adithya',
    role: 'State Level Squash Champion',
    rating: 5,
    text: 'Vikram\'s speed and biomechanics sessions elevated my reactive speed by 15%. This is the only facility in South India that provides barbell velocity tracking. Best investment I\'ve ever made in my career.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    tag: 'Titan Strength Athlete'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    category: 'Facility',
    image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800',
    title: 'The Elite Lifting Sanctuary'
  },
  {
    id: 'gal-2',
    category: 'Equipments',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
    title: 'Precision-Machined Heavy Dumbbells'
  },
  {
    id: 'gal-3',
    category: 'Training',
    image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=800',
    title: 'One-on-One Biomechanical Coaching'
  },
  {
    id: 'gal-4',
    category: 'Recovery',
    image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&q=80&w=800',
    title: 'Thermal Sauna and Infrared Recovery Room'
  },
  {
    id: 'gal-5',
    category: 'Facility',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800',
    title: 'High-ceiling strength arena with scenic Madurai skyline views'
  },
  {
    id: 'gal-6',
    category: 'Recovery',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    title: 'Post-Workout Bio-Lounge & Electrolyte Station'
  }
];
