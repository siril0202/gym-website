export interface Program {
  id: string;
  title: string;
  description: string;
  duration: string;
  intensity: 'Beginner' | 'Intermediate' | 'Advanced' | 'Elite';
  image: string;
  features: string[];
}

export interface MembershipPlan {
  id: string;
  name: string;
  priceMonthly: number;
  priceAnnual: number;
  badge?: string;
  description: string;
  features: string[];
  ctaText: string;
  popular?: boolean;
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  certifications: string[];
  experience: string;
  specialty: string;
}

export interface TransformationStory {
  id: string;
  name: string;
  age: number;
  achievement: string;
  beforeImg: string;
  afterImg: string;
  beforeStats: string;
  afterStats: string;
  duration: string;
  quote: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  image: string;
  tag: string;
}

export interface GalleryItem {
  id: string;
  category: 'Facility' | 'Equipments' | 'Training' | 'Recovery';
  image: string;
  title: string;
}
