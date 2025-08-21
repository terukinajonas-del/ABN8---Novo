
export interface NavLink {
  label: string;
  href: string;
}

export interface Solution {
  title: string;
  description: string;
  details: string;
}

export interface Sector {
  name: string;
  description: string;
  image: string;
}

export interface CaseStudy {
  id: number;
  title: string;
  kpi: string;
  sector: string;
  solution: string;
  testimonial: string;
  client: string;
}

export type AnalyticsEvent = 'cta_click' | 'form_submit' | 'accordion_toggle';
