export type CapabilityCategory =
  | 'Websites'
  | 'Automations'
  | 'Backend Systems'
  | 'Business Tools'
  | 'Custom Websites'
  | 'Workflow Automation';

export interface MetricItem {
  value: string;
  label: string;
  context: string;
}

export interface TechnicalDecision {
  problem: string;
  decision: string;
  tradeoff: string;
  outcome: string;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  type: 'client' | 'api' | 'worker' | 'database' | 'integration' | 'cache';
  tech: string;
  details: string;
}

export interface ArchitectureFlow {
  title: string;
  description: string;
  nodes: ArchitectureNode[];
  connections: { from: string; to: string; label?: string }[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  industry: string;
  category: CapabilityCategory;
  role: string;
  timeline: string;
  technologies: string[];
  summary: string;
  featured: boolean;
  
  // Structured Case Study Breakdown (Sections 10 & 16)
  problem: {
    broken: string;
    inefficient: string;
    missing: string;
    costingClient: string;
  };
  objective: string;
  solution: string;
  architecture: ArchitectureFlow;
  technicalDecisions: TechnicalDecision[];
  results: {
    summary: string;
    metrics: MetricItem[];
  };
  evidence: {
    description: string;
    items: {
      title: string;
      caption: string;
      codeSnippet?: string;
      previewType: 'ui' | 'flow' | 'api' | 'log';
    }[];
  };
  whatLearned: string;
  testimonial?: {
    quote: string;
    author: string;
    role: string;
    company: string;
  };
  githubUrl?: string;
  liveUrl?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: CapabilityCategory;
  tagline: string;
  overview: string;
  problemSolved: string[];
  whatIsIncluded: string[];
  howItDiffers: string;
  engineeringApproach: string;
  architectureExample: ArchitectureFlow;
  deliverables: string[];
  relatedCaseStudySlug: string;
}

export interface InsightArticle {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  category: 'Engineering' | 'Automation' | 'Business Systems' | 'Web' | 'Architecture' | 'Lessons From Building';
  summary: string;
  keywords?: string[];
  author?: {
    name: string;
    role: string;
    bio: string;
    verifiedOwnershipStatement: string;
  };
  content: {
    intro: string;
    sections: {
      heading: string;
      body: string;
      codeBlock?: {
        language: string;
        code: string;
        caption?: string;
      };
      keyInsight?: string;
    }[];
    conclusion: string;
  };
  relatedProjectSlug?: string;
}

export type EvidenceClaimType =
  | 'verified'
  | 'client-reported'
  | 'measured'
  | 'estimated'
  | 'demonstrated'
  | 'prototype'
  | 'not-publicly-verifiable';

export interface SocialProofItem {
  id: string;
  quote: string;
  author: string;
  title: string;
  company: string;
  projectOutcome: string;
  claimType?: EvidenceClaimType;
  avatarText?: string;
}

export interface TimelineItem {
  period: string;
  role: string;
  organization: string;
  type: 'Work' | 'Education' | 'Milestone';
  description: string;
  achievements: string[];
  technologies?: string[];
}

export interface StackCategory {
  name: string;
  description: string;
  items: {
    name: string;
    role: string;
    level: 'Primary' | 'Secondary';
    useCase: string;
  }[];
}

export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'closed' | 'spam';

export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  needCategory: string;
  problemToSolve: string;
  budget?: string;
  preferredTimeline?: string;
  phone?: string;
  preferredEngagement?: string;
  consentAgreed?: boolean;
}

export interface ContactSubmissionPayload {
  name: string;
  email: string;
  company?: string;
  projectType: string;
  message: string;
  budget?: string;
  timeline?: string;
  phone?: string;
  preferredEngagement?: string;
  source?: string;
  page?: string;
  landingPage?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  referrer?: string;
  submittedAt?: string;
  userAgent?: string;
  consentAgreed: boolean;
  turnstileToken?: string;
  honeypot?: string;
  idempotencyKey?: string;
}

export interface ContactSubmissionResponse {
  success: boolean;
  message: string;
  leadId?: string;
  warning?: string;
  errorType?: 'validation' | 'rate_limit' | 'spam' | 'server' | 'duplicate';
  errors?: Record<string, string>;
}

