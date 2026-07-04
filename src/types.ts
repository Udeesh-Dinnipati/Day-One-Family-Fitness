export interface ClassProgram {
  id: string;
  name: string;
  description: string;
  category: 'strength' | 'conditioning' | 'flexibility' | 'powerlifting';
  iconName: string;
  benefits: string[];
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  specialities: string[];
  quote: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  isPopular: boolean;
  ctaText: string;
  badge?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  role?: string;
}

export interface ScheduleItem {
  id: string;
  className: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  time: string;
  trainer: string;
  category: 'strength' | 'conditioning' | 'flexibility' | 'powerlifting';
  intensity: 'Low' | 'Medium' | 'High';
}
