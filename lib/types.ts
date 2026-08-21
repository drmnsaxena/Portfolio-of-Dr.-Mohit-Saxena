export type PublicationStatus = "draft" | "verified" | "hidden";

export interface Publishable {
  id: string;
  status: PublicationStatus;
}

export interface Metric extends Publishable {
  value: string;
  label: string;
  context: string;
}

export interface CareerEntry extends Publishable {
  organization: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface CaseStudy extends Publishable {
  eyebrow: string;
  title: string;
  challenge: string;
  approach: string;
  impact: string;
  tags: string[];
}

export interface Framework extends Publishable {
  title: string;
  description: string;
  stages: string[];
}

export interface Article extends Publishable {
  title: string;
  summary: string;
  topic: string;
}

export interface SpeakingTopic extends Publishable {
  title: string;
  summary: string;
  audience: string;
}

export interface Testimonial extends Publishable {
  quote: string;
  attribution: string;
}

export interface MediaItem extends Publishable {
  year: string;
  title: string;
  type: string;
  context: string;
}
