// User Data
export const dummyUser = {
  id: 'user_1',
  email: 'john@example.com',
  name: 'John Doe',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
  age: 32,
  gender: 'Male',
  subscription: 'premium_annual',
  sleepGoal: 8,
  timezone: 'UTC+5:30',
  joinedDate: '2024-01-15',
};

// Sleep Log Data (Last 30 days)
export const dummySleepLogs = [
  {
    id: 'log_1',
    userId: 'user_1',
    date: '2025-11-27',
    bedtime: '22:30',
    wakeTime: '06:45',
    duration: 8.25,
    quality: 8,
    mood: 'great',
    notes: 'Excellent sleep, felt refreshed',
    tags: ['good_exercise', 'low_stress', 'meditation'],
  },
  {
    id: 'log_2',
    userId: 'user_1',
    date: '2025-11-26',
    bedtime: '23:15',
    wakeTime: '07:00',
    duration: 7.75,
    quality: 7,
    mood: 'good',
    notes: 'Had coffee after 4pm, slight impact',
    tags: ['caffeine', 'mild_stress'],
  },
  {
    id: 'log_3',
    userId: 'user_1',
    date: '2025-11-25',
    bedtime: '22:00',
    wakeTime: '06:30',
    duration: 8.5,
    quality: 9,
    mood: 'excellent',
    notes: 'Perfect sleep, meditation before bed helped',
    tags: ['meditation', 'no_caffeine', 'exercise'],
  },
  {
    id: 'log_4',
    userId: 'user_1',
    date: '2025-11-24',
    bedtime: '23:45',
    wakeTime: '06:45',
    duration: 6.75,
    quality: 5,
    mood: 'tired',
    notes: 'Late night work, disrupted sleep',
    tags: ['high_stress', 'late_work'],
  },
  {
    id: 'log_5',
    userId: 'user_1',
    date: '2025-11-23',
    bedtime: '22:20',
    wakeTime: '06:30',
    duration: 8.17,
    quality: 8,
    mood: 'great',
    notes: 'Good sleep routine',
    tags: ['exercise', 'meditation'],
  },
];

// Sleep Insights
export const dummySleepInsights = {
  lastNight: {
    score: 85,
    quality: 8,
    duration: 8.25,
  },
  weeklyAverage: {
    score: 82,
    quality: 7.5,
    duration: 7.9,
  },
  monthlyAverage: {
    score: 80,
    quality: 7.2,
    duration: 7.8,
  },
  trends: {
    improving: ['duration', 'quality'],
    declining: [],
    stable: ['bedtime_consistency'],
  },
  recommendations: [
    {
      id: 'rec_1',
      title: 'Maintain Consistent Bedtime',
      description: 'Your bedtime varies by 1.5 hours. Try to go to bed within 30 minutes of your target time.',
      priority: 'high',
      category: 'routine',
    },
    {
      id: 'rec_2',
      title: 'Limit Evening Caffeine',
      description: 'Caffeine after 4pm may be affecting your sleep quality. Try cutting off by 2pm.',
      priority: 'medium',
      category: 'lifestyle',
    },
    {
      id: 'rec_3',
      title: 'Continue Meditation Practice',
      description: 'Your sleep quality improves significantly on days you meditate. Keep it up!',
      priority: 'low',
      category: 'wellness',
    },
  ],
};

// Testimonials
export const dummyTestimonials = [
  {
    id: 'test_1',
    name: 'Sarah Johnson',
    role: 'Software Engineer',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    rating: 5,
    text: 'SleepVital has completely transformed my sleep. The insights are incredibly accurate and the recommendations are spot-on.',
  },
  {
    id: 'test_2',
    name: 'James Wilson',
    role: 'Entrepreneur',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
    rating: 5,
    text: 'I\'ve tried many sleep tracking apps, but SleepVital is by far the best. The personalized coaching is a game-changer.',
  },
  {
    id: 'test_3',
    name: 'Mike Chen',
    role: 'Teacher',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
    rating: 5,
    text: 'My sleep quality has improved dramatically since using SleepVital. I wake up feeling refreshed every morning.',
  },
];

// Pricing Plans
export const dummyPricingPlans = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    period: 'month',
    features: [
      'Basic sleep logging',
      '7-day history',
      'Basic insights',
      'Community support',
    ],
    popular: false,
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 11.99,
    period: 'month',
    features: [
      'Unlimited sleep logging',
      '90-day history',
      'Advanced insights & analytics',
      'Personalized recommendations',
      'Sleep coaching',
      'Priority support',
    ],
    popular: true,
  },
  {
    id: 'annual',
    name: 'Premium Annual',
    price: 95.99,
    period: 'year',
    features: [
      'Everything in Premium',
      'Unlimited history',
      'AI-powered insights',
      '1-on-1 sleep coaching',
      'Custom sleep plans',
      '24/7 priority support',
    ],
    popular: false,
    discount: '33% OFF',
  },
  {
    id: 'smb',
    name: 'SMB / Enterprise',
    price: null,
    period: 'custom',
    features: [
      'Everything in Premium Annual',
      'Team management dashboard',
      'Bulk user management',
      'Custom integrations',
      'Dedicated account manager',
      'SLA guarantees',
    ],
    popular: false,
    customPricing: true,
  },
];

