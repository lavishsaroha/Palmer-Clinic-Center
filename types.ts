import { LucideIcon } from 'lucide-react';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon?: LucideIcon;
  details?: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
