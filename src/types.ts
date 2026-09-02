export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  iconName: string;
  shortDesc: string;
  description: string;
  features: string[];
  deliverables: string[];
  technologies: string[];
  popular?: boolean;
}

export interface SoftwareProduct {
  id: string;
  title: string;
  subtitle: string;
  category: 'Healthcare' | 'Retail & POS' | 'ERP & Finance' | 'Logistics & Fleet' | 'Education & LMS' | 'Real Estate' | 'AI & Enterprise';
  badge?: 'HOT' | 'POPULAR' | 'AI-POWERED' | 'ENTERPRISE' | 'NEW';
  headerColor: string; // Tailwind color class or hex
  price: string;
  pricingPeriod?: string;
  shortDesc: string;
  features: string[];
  metrics: string;
  techStack: string[];
  demoType: 'hospital' | 'pos' | 'restaurant' | 'erp' | 'logistics' | 'ecommerce' | 'accounting' | 'general';
}

export interface TechItem {
  name: string;
  category: 'Frontend' | 'Backend' | 'Mobile' | 'Database' | 'Cloud & DevOps' | 'AI & Data';
  icon: string;
  badge?: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  number: string;
  title: string;
  timeline: string;
  description: string;
  keyOutputs: string[];
}

export interface SectorItem {
  id: string;
  title: string;
  iconName: string;
  description: string;
  sampleUseCases: string[];
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  category: string;
  bannerColor: string;
  description: string;
  metrics: { label: string; value: string }[];
  technologies: string[];
  outcomes: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  country: string;
  flag: string;
  rating: number;
  content: string;
  avatar: string;
  projectDelivered: string;
}

export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  price: string;
  priceNote: string;
  popular?: boolean;
  features: string[];
  recommendedFor: string;
  deliveryTime: string;
}

export interface FaqItem {
  id: string;
  category: 'Software & Apps' | 'SEO & Rankings' | 'Meta & TikTok Ads' | 'Business Consulting' | 'Hiring & Pricing';
  question: string;
  answer: string;
  tags: string[];
}

export interface HireRole {
  id: string;
  name: string;
  avatar: string;
  title: string;
  category: 'Developers' | 'Ads & Marketing' | 'SEO' | 'SMM' | 'UI/UX & Creative';
  level: 'Senior' | 'Lead' | 'Specialist' | 'Growth Expert';
  hourlyRate: number; // e.g. 10, 15, 25, 35, 45
  monthlyRate: number; // between $99 and $999 (e.g. 99, 149, 299, 499, 650, 799, 899, 999)
  experienceYears: string;
  tagline: string;
  description: string;
  skills: string[];
  tools: string[];
  deliverables: string[];
  badge?: string;
  availability: 'Available Immediately' | 'Part-time & Full-time' | '1 Spot Available';
  popular?: boolean;
}

export interface SeoPackage {
  id: string;
  name: string;
  badge?: string;
  tagline: string;
  monthlyPrice: number;
  yearlyMonthlyPrice: number;
  sitesCount: string;
  articlesCount: string;
  aiVisibilityPrompts: string;
  features: string[];
  popular?: boolean;
}

export interface SmmPackage {
  id: string;
  name: string;
  badge?: string;
  tagline: string;
  accountsCount: number;
  monthlyPrice: number;
  postsPerMonth: string;
  features: string[];
  supportedPlatforms: string[];
  popular?: boolean;
}

