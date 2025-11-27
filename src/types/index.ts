export interface User {
  id: string;
  email: string;
  name: string;
  avatar: string;
  age: number;
  gender: string;
  subscription: string;
  sleepGoal: number;
  timezone: string;
  joinedDate: string;
}

export interface SleepLog {
  id: string;
  userId: string;
  date: string;
  bedtime: string;
  wakeTime: string;
  duration: number;
  quality: number;
  mood: string;
  notes?: string;
  tags?: string[];
}

export interface SleepInsight {
  lastNight: {
    score: number;
    quality: number;
    duration: number;
  };
  weeklyAverage: {
    score: number;
    quality: number;
    duration: number;
  };
  monthlyAverage: {
    score: number;
    quality: number;
    duration: number;
  };
  trends: {
    improving: string[];
    declining: string[];
    stable: string[];
  };
  recommendations: Recommendation[];
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  text: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  period: string;
  features: string[];
  popular: boolean;
}

