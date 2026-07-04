import { ClassProgram, Trainer, PricingPlan, Testimonial, ScheduleItem } from './types';

export const gymInfo = {
  name: "Day One Family Fitness",
  tagline: "Everyone is welcome here. You can start over.",
  slogan: "Day One or One Day? You Decide.",
  description: "Day One Family Fitness is Lampasas's premier hometown gym, offering regular indoor workout equipment alongside a rugged outdoor training arena. Whether you are a bodybuilder, powerlifter, CrossFit enthusiast, or starting your fitness journey, we support you with premium equipment, supportive coaching, and a welcoming community.",
  phone: "+1 512-564-1744",
  email: "dayoneff@gmail.com",
  address: "2208 S Highway 281, Lampasas, TX 76550",
  hours: [
    { days: "Monday - Friday", hours: "5:00 AM - 9:00 PM" },
    { days: "Saturday", hours: "8:00 AM - 6:00 PM" },
    { days: "Sunday", hours: "1:00 PM - 5:00 PM" }
  ],
  facebookUrl: "https://www.facebook.com/dayonefamilyfitness",
  instagramUrl: "https://www.instagram.com/day1ff",
  coordinates: { lat: 31.0423, lng: -98.1798 }
};

export const classPrograms: ClassProgram[] = [
  {
    id: "restorative-stretch",
    name: "Gentle & Restorative Stretching",
    description: "Stretch, restore, and reset your body. Perfect for decompression, releasing tension, and easing mind-body stiffness.",
    category: "flexibility",
    iconName: "Compass",
    benefits: ["Relieves muscle soreness", "Improves overall posture", "Supports joint mobility", "Calms the nervous system"]
  },
  {
    id: "fusion-stretch",
    name: "Fusion Stretch & Flow",
    description: "Move, flow, and strengthen. Blends active stretch series with functional alignment postures for core engagement.",
    category: "flexibility",
    iconName: "Wind",
    benefits: ["Increases dynamic flexibility", "Core-to-limb balance", "Fluid breath integration", "Enhanced active range of motion"]
  },
  {
    id: "power-stretch",
    name: "Power Stretch & Mobilize",
    description: "Power, mobilize, and build. High-intensity mobility routines that target deep tissue release to build explosive functional power.",
    category: "flexibility",
    iconName: "Zap",
    benefits: ["Enhances compound lifts", "Targets tight athletic muscles", "Durable ligament loading", "Improves workout recovery"]
  },
  {
    id: "powerlifting",
    name: "Powerlifting & Barbell Club",
    description: "Master the big three: Squat, Bench Press, and Deadlift. Heavy duty coaching with custom programming for raw strength gains.",
    category: "powerlifting",
    iconName: "Flame",
    benefits: ["Peak neurological strength", "Refined squat/bench/deadlift form", "Safe heavy loading strategies", "State-of-the-art power racks"]
  },
  {
    id: "outdoor-strongman",
    name: "Outdoor Tactical Training",
    description: "Take advantage of our custom outdoor training yard. Push sleds, flip tractor tires, carry heavy frames, and enjoy training in the fresh Texas air.",
    category: "conditioning",
    iconName: "Sun",
    benefits: ["Real-world functional endurance", "Unconventional load carrying", "Sturdy sun-soaked workouts", "High metabolic conditioning"]
  },
  {
    id: "hypertrophy-builder",
    name: "Bodybuilding & Cable Sculpting",
    description: "Utilize our newly upgraded, massive 16-station cable machine setup. Isolate target muscles, maintain constant tension, and build custom symmetry.",
    category: "strength",
    iconName: "Dumbbell",
    benefits: ["Optimized mechanical tension", "16-station cable freedom", "Focused aesthetic isolations", "Safe muscle overload"]
  }
];

export const trainers: Trainer[] = [
  {
    id: "coach-justin",
    name: "Coach Justin",
    role: "Founder & Head Strength Coach",
    bio: "Justin founded Day One Family Fitness with a vision: to build a hometown haven where everyone can start over. He specializes in strength progression and heavy barbell training.",
    imageUrl: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=600&auto=format&fit=crop",
    specialities: ["Powerlifting", "Olympic Weightlifting", "Functional Conditioning"],
    quote: "No matter where you are starting, today can be your Day One. We build strong families here."
  },
  {
    id: "coach-sarah",
    name: "Coach Sarah",
    role: "Lead Stretch & Mobility Director",
    bio: "Sarah designs and leads our signature stretching and restorative classes. She focuses on biomechanics, joint decompression, and athletic recovery.",
    imageUrl: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=600&auto=format&fit=crop",
    specialities: ["Restorative Stretching", "Fusion Yoga Flow", "Sports Posture Recovery"],
    quote: "True strength is nothing without longevity. Your recovery determines your output."
  },
  {
    id: "coach-marcus",
    name: "Coach Marcus",
    role: "Outdoor Tactical Conditioning Coach",
    bio: "Marcus runs the outdoor arena and conditioning programs. A former competitive athlete, he is passionate about sandbag carries, tire flips, and grit training.",
    imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop",
    specialities: ["Strongman Training", "High-Intensity Interval Training", "Grit & Agility Drills"],
    quote: "Step outside your comfort zone—and into our outdoor training yard. Your potential has no roof."
  }
];

export const pricingPlans: PricingPlan[] = [
  {
    id: "day-pass",
    name: "Day Pass",
    price: "$10",
    period: "Single Visit",
    description: "Perfect for travelers, visitors, or those who want to test out our indoor and outdoor setups before committing.",
    features: [
      "Full access to regular indoor equipment",
      "Full access to the outdoor training yard",
      "Upgraded 16-station cable machine use",
      "No contract or long-term sign up",
      "Complimentary locker use"
    ],
    isPopular: false,
    ctaText: "Get Day Pass"
  },
  {
    id: "single-membership",
    name: "Hometown Single",
    price: "$39",
    period: "Month",
    description: "Our signature access plan. Built for individuals dedicated to training in a professional, distraction-free facility.",
    features: [
      "Unlimited 24/7 keycard access optionality",
      "Full use of indoor & outdoor fitness zones",
      "Access to specialty stretching classes",
      "Discount on official Day One gear",
      "Free initial body mapping session"
    ],
    isPopular: true,
    ctaText: "Join as Single",
    badge: "Best Seller"
  },
  {
    id: "family-membership",
    name: "Family Combo",
    price: "$69",
    period: "Month",
    description: "A high-value membership for two family members living in the same household. Start over, together.",
    features: [
      "Dual member access at a heavily discounted rate",
      "All features of the Hometown Single membership",
      "Bring up to 2 kids (12-16) for supervised open gym",
      "Free entries to weekend fitness challenges",
      "Two complimentary Day One member tees"
    ],
    isPopular: false,
    ctaText: "Join as Family",
    badge: "Best Value"
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "t-1",
    author: "Robert G.",
    rating: 5,
    text: "I got a year membership for a good price for two people! Unbeatable value for both indoor and outdoor setups. Justin is fantastic.",
    date: "2 months ago",
    role: "Member since 2025"
  },
  {
    id: "t-2",
    author: "Jessica M.",
    rating: 5,
    text: "Friendly staff, clean place. It is wonderful having a gym that feels like family instead of a massive corporate chain.",
    date: "1 month ago",
    role: "Local Resident"
  },
  {
    id: "t-3",
    author: "David L.",
    rating: 5,
    text: "Plus the prices I was quoted was very good. No hidden fees or annoying signup traps. Pure iron, great people, and excellent cable machines.",
    date: "3 weeks ago",
    role: "Powerlifter"
  },
  {
    id: "t-4",
    author: "Brandon K.",
    rating: 5,
    text: "The outdoor training area is incredible for tire flips and sled pushes. It adds a whole different dimension to working out that you won't find anywhere else in Lampasas.",
    date: "2 weeks ago",
    role: "Crossfitter"
  }
];

export const weeklySchedule: ScheduleItem[] = [
  // Monday
  {
    id: "sch-1",
    className: "Gentle & Restorative Stretching",
    day: "Monday",
    time: "6:00 PM - 7:00 PM",
    trainer: "Coach Sarah",
    category: "flexibility",
    intensity: "Low"
  },
  // Tuesday
  {
    id: "sch-2",
    className: "Fusion Stretch & Flow",
    day: "Tuesday",
    time: "6:00 PM - 7:00 PM",
    trainer: "Coach Sarah",
    category: "flexibility",
    intensity: "Medium"
  },
  // Thursday
  {
    id: "sch-3",
    className: "Power Stretch & Mobilize",
    day: "Thursday",
    time: "6:00 PM - 7:00 PM",
    trainer: "Coach Sarah",
    category: "flexibility",
    intensity: "High"
  },
  // Monday morning strength
  {
    id: "sch-4",
    className: "Barbell Club: Heavy Squats",
    day: "Monday",
    time: "8:00 AM - 9:30 AM",
    trainer: "Coach Justin",
    category: "powerlifting",
    intensity: "High"
  },
  // Wednesday morning strength
  {
    id: "sch-5",
    className: "Barbell Club: Bench & Accessory",
    day: "Wednesday",
    time: "8:00 AM - 9:30 AM",
    trainer: "Coach Justin",
    category: "powerlifting",
    intensity: "High"
  },
  // Friday morning strength
  {
    id: "sch-6",
    className: "Barbell Club: Heavy Deadlifts",
    day: "Friday",
    time: "8:00 AM - 9:30 AM",
    trainer: "Coach Justin",
    category: "powerlifting",
    intensity: "High"
  },
  // Saturday outdoor conditioning
  {
    id: "sch-7",
    className: "Outdoor Tactical Grit",
    day: "Saturday",
    time: "9:00 AM - 10:30 AM",
    trainer: "Coach Marcus",
    category: "conditioning",
    intensity: "High"
  }
];

export const galleryImages = [
  {
    id: "gal-1",
    title: "Upgraded 16-Station Cable Machine",
    description: "Our massive new cable machine offering maximum training flexibility.",
    imageUrl: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=800&auto=format&fit=crop",
    tag: "Indoor"
  },
  {
    id: "gal-2",
    title: "Outdoor Heavy Lifting Yard",
    description: "Tire flips, sled pushes, and tactical strongman gear in the Texas sun.",
    imageUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop",
    tag: "Outdoor"
  },
  {
    id: "gal-3",
    title: "Specialty Barbell Zone",
    description: "Rogue bars, competition plates, and solid steel racks for pure heavy powerlifting.",
    imageUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop",
    tag: "Indoor"
  },
  {
    id: "gal-4",
    title: "Mobility & Restorative Zone",
    description: "Calm, clean, spacious studio layout for deep recovery stretching.",
    imageUrl: "https://images.unsplash.com/photo-1603988363607-e1e4a66962c6?q=80&w=800&auto=format&fit=crop",
    tag: "Studio"
  },
  {
    id: "gal-5",
    title: "Hometown Fitness Community",
    description: "A welcoming atmosphere where friends train together and encourage every lift.",
    imageUrl: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=800&auto=format&fit=crop",
    tag: "Community"
  },
  {
    id: "gal-6",
    title: "Durable Outdoor Conditioning Sleds",
    description: "Perfect turf track for high-intensity weighted sled runs.",
    imageUrl: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=800&auto=format&fit=crop",
    tag: "Outdoor"
  }
];
