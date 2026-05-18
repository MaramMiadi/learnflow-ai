export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  instructorAvatar: string;
  thumbnail: string;
  rating: number;
  reviewCount: number;
  price: number | null;
  isFree: boolean;
  isPremium: boolean;
  category: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  enrollmentCount: number;
  lessonsCount: number;
  progress?: number;
  tags: string[];
  isPublished?: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  courseCount: number;
  color: string;
}

export const categories: Category[] = [
  { id: "1", name: "DevOps", icon: "server", courseCount: 42, color: "primary" },
  { id: "2", name: "Cloud", icon: "cloud", courseCount: 38, color: "primary" },
  { id: "3", name: "AI & ML", icon: "brain", courseCount: 56, color: "premium" },
  { id: "4", name: "Web Development", icon: "code", courseCount: 89, color: "success" },
  { id: "5", name: "Data Science", icon: "bar-chart", courseCount: 34, color: "warning" },
  { id: "6", name: "UI/UX Design", icon: "palette", courseCount: 27, color: "premium" },
];

export const courses: Course[] = [
  {
    id: "1",
    title: "Complete Docker & Kubernetes Masterclass",
    description: "Learn containerization and orchestration from scratch. Deploy microservices with confidence.",
    instructor: "Sarah Chen",
    instructorAvatar: "",
    thumbnail: "",
    rating: 4.8,
    reviewCount: 2340,
    price: 49.99,
    isFree: false,
    isPremium: true,
    category: "DevOps",
    difficulty: "Intermediate",
    duration: "24h 30m",
    enrollmentCount: 12500,
    lessonsCount: 186,
    progress: 65,
    tags: ["Docker", "Kubernetes", "CI/CD"],
  },
  {
    id: "2",
    title: "AWS Cloud Practitioner Certification Prep",
    description: "Prepare for the AWS Cloud Practitioner exam with hands-on labs and practice tests.",
    instructor: "James Miller",
    instructorAvatar: "",
    thumbnail: "",
    rating: 4.9,
    reviewCount: 4120,
    price: null,
    isFree: true,
    isPremium: false,
    category: "Cloud",
    difficulty: "Beginner",
    duration: "18h 15m",
    enrollmentCount: 34200,
    lessonsCount: 142,
    progress: 30,
    tags: ["AWS", "Cloud", "Certification"],
  },
  {
    id: "3",
    title: "Deep Learning with PyTorch",
    description: "Master neural networks, CNNs, RNNs, and transformers with practical projects.",
    instructor: "Dr. Priya Patel",
    instructorAvatar: "",
    thumbnail: "",
    rating: 4.7,
    reviewCount: 1890,
    price: 79.99,
    isFree: false,
    isPremium: true,
    category: "AI & ML",
    difficulty: "Advanced",
    duration: "32h 45m",
    enrollmentCount: 8900,
    lessonsCount: 210,
    tags: ["PyTorch", "Deep Learning", "AI"],
  },
  {
    id: "4",
    title: "React & TypeScript: Building Modern Web Apps",
    description: "Build production-ready web applications with React 18, TypeScript, and modern tooling.",
    instructor: "Alex Rivera",
    instructorAvatar: "",
    thumbnail: "",
    rating: 4.9,
    reviewCount: 5670,
    price: 39.99,
    isFree: false,
    isPremium: false,
    category: "Web Development",
    difficulty: "Intermediate",
    duration: "28h 10m",
    enrollmentCount: 28400,
    lessonsCount: 195,
    progress: 90,
    tags: ["React", "TypeScript", "Web"],
  },
  {
    id: "5",
    title: "Python for Data Science & Analytics",
    description: "Learn data analysis, visualization, and statistical modeling with Python.",
    instructor: "Maria Santos",
    instructorAvatar: "",
    thumbnail: "",
    rating: 4.6,
    reviewCount: 3210,
    price: null,
    isFree: true,
    isPremium: false,
    category: "Data Science",
    difficulty: "Beginner",
    duration: "20h 30m",
    enrollmentCount: 45100,
    lessonsCount: 156,
    tags: ["Python", "Data Science", "Analytics"],
  },
  {
    id: "6",
    title: "Figma UI/UX Design System Mastery",
    description: "Create scalable design systems and component libraries in Figma.",
    instructor: "Emma Thompson",
    instructorAvatar: "",
    thumbnail: "",
    rating: 4.8,
    reviewCount: 1560,
    price: 59.99,
    isFree: false,
    isPremium: true,
    category: "UI/UX Design",
    difficulty: "Intermediate",
    duration: "16h 20m",
    enrollmentCount: 6700,
    lessonsCount: 98,
    tags: ["Figma", "UI/UX", "Design Systems"],
  },
];

export const testimonials = [
  {
    id: "1",
    name: "David Kim",
    role: "Software Engineer at Google",
    content: "The AI tutor feature is game-changing. It helped me understand complex concepts in half the time.",
    avatar: "",
    rating: 5,
  },
  {
    id: "2",
    name: "Lisa Wang",
    role: "Data Scientist at Netflix",
    content: "Best learning platform I've used. The course quality and AI-powered recommendations are outstanding.",
    avatar: "",
    rating: 5,
  },
  {
    id: "3",
    name: "Omar Hassan",
    role: "DevOps Lead at Stripe",
    content: "Got my AWS certification in just 3 weeks. The structured learning path and practice tests were perfect.",
    avatar: "",
    rating: 5,
  },
];

export const pricingPlans = [
  {
    id: "free",
    name: "Free",
    price: 0,
    description: "Get started with free courses",
    features: [
      "Access to 50+ free courses",
      "Basic AI tutor (5 questions/day)",
      "Community forums",
      "Course certificates",
    ],
    cta: "Start Free",
    popular: false,
  },
  {
    id: "premium",
    name: "Premium",
    price: 19.99,
    description: "Unlock your full potential",
    features: [
      "All courses unlimited access",
      "Unlimited AI tutor",
      "Priority support",
      "Verified certificates",
      "Offline downloads",
      "Advanced analytics",
    ],
    cta: "Start Premium",
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: null,
    description: "For teams and organizations",
    features: [
      "Everything in Premium",
      "Team management",
      "Custom learning paths",
      "SSO integration",
      "Dedicated account manager",
      "API access",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export const dashboardStats = {
  coursesEnrolled: 8,
  completionPercentage: 67,
  hoursStudied: 124,
  aiQuestionsAsked: 342,
  certificatesEarned: 3,
  learningStreak: 14,
};
