import type { Localized } from "./i18n";

export interface KnowledgeItem {
  id: number;
  category: string;
  keywords?: string[];
  question: Localized;
  answer: Localized;
}

export interface EmergencyGuidance {
  id: number;
  title: Localized;
  triggers: string[];
  guidance: Localized;
  approved: boolean;
}

export interface Story {
  slug: string;
  name: string;
  photo: string;
  videoUrl: string;
  published: boolean;
  title: Localized;
  shortDescription: Localized;
  story: Localized[];
}

export interface Partner {
  slug: string;
  name: string;
  website: string;
  logo: string;
  photo?: string;
  tagline: Localized;
  description: Localized;
  points: Localized[];
  links?: { label: string; url: string }[];
}

/** Chatbot retrieval result (computed client-side). */
export interface RetrievalMatch {
  id: number;
  question: Localized;
  answer: Localized;
  category: string;
  score: number;
}

export interface ChatResult {
  best: RetrievalMatch | null;
  related: RetrievalMatch[];
  belowThreshold: boolean;
  emergency: EmergencyGuidance | null;
}
