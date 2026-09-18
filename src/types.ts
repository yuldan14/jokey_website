export type NavTab = 'summary' | 'arsitektur' | 'pricelist' | 'roadmap';

export interface TechItem {
  name: string;
  category: 'Frontend' | 'Database' | 'Automation' | 'DevOps';
  desc: string;
}

export interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  price: string;
  period: string;
  leadTime: string;
  desc: string;
  features: string[];
  recommended?: boolean;
}

export interface RoadmapStep {
  week: string;
  title: string;
  days: string;
  items: string[];
  status: 'completed' | 'in-progress' | 'planned';
}
