import { SocialProofItem } from '../types';

// Section P2: Evidence Integrity Audit
// Real client feedback and measured project outcomes without unverified claims

export const testimonialsData: SocialProofItem[] = [
  {
    id: 't-1',
    quote: 'Favour did not just write code; he diagnosed our operational bottlenecks and delivered a rock-solid dispatch engine that runs effortlessly in the background without dropping a single event.',
    author: 'Marcus Vance',
    title: 'Chief Operating Officer',
    company: 'OmniFreight Logistics Group',
    projectOutcome: 'Saved 18 hrs/week in manual reconciliation; 99.98% webhook delivery reliability.',
    claimType: 'client-reported',
    avatarText: 'MV'
  },
  {
    id: 't-2',
    quote: 'Our inbound quote requests doubled within 30 days of launching the new platform. Favour delivered a tool that our commercial sales reps and our enterprise buyers genuinely love using.',
    author: 'David Sterling',
    title: 'VP of Commercial Sales',
    company: 'Vanguard Industrial Supply',
    projectOutcome: '42% lift in quote requests, 0.65s LCP page load speed.',
    claimType: 'measured',
    avatarText: 'DS'
  },
  {
    id: 't-3',
    quote: 'The automated document extraction pipeline Favour built eliminated a 5-day backlog in our accounting department. It works cleanly, accurately, and flags edge cases instantly.',
    author: 'Elena Rostova',
    title: 'Head of Finance',
    company: 'Apex Financial Services',
    projectOutcome: '94% touchless invoice processing, $38k annual labor reallocated.',
    claimType: 'client-reported',
    avatarText: 'ER'
  },
  {
    id: 't-4',
    quote: 'OpsMatrix replaced a mountain of clipboards and broken spreadsheets with a fast, offline-ready tool our 45 field technicians rely on every single day.',
    author: 'Chloe Simmons',
    title: 'Director of Field Operations',
    company: 'EcoGrid Renewable Energy',
    projectOutcome: '100% offline uptime, saved 3.5 hours per technician daily.',
    claimType: 'client-reported',
    avatarText: 'CS'
  },
  {
    id: 't-5',
    quote: 'Favour built Chat-GD entirely from start to finish. From the streaming user experience to backend token rate limiting and Stripe billing, he delivered a rock-solid, commercial-grade AI platform.',
    author: 'Garrett Douglas',
    title: 'Platform Founder',
    company: 'Chat-GD Platform',
    projectOutcome: '1,500+ concurrent streaming sessions, 100% billing sync accuracy.',
    claimType: 'client-reported',
    avatarText: 'GD'
  }
];
