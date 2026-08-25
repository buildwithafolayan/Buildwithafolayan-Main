import { TimelineItem } from '../types';

export const experienceData: TimelineItem[] = [
  {
    period: '2023 — Present',
    role: 'Lead Technical Solutions Engineer & Systems Architect',
    organization: 'BuildWithAfolayan / Independent Practice',
    type: 'Work',
    description: 'Partnering with mid-market businesses, startups, and operational leaders to architect bespoke web applications, event-driven backend systems, and automated operational pipelines.',
    achievements: [
      'Engineered and deployed 15+ production systems spanning AI multi-persona platforms, logistics dispatch, B2B commerce, document automation, and field service management.',
      'Designed event-driven webhook ingestion architectures processing 500,000+ monthly events with 99.98% delivery success.',
      'Built automated AI invoice and contract extraction pipelines eliminating over 300 collective hours of monthly manual data entry.',
      'Constructed high-speed headless web applications achieving 100/100 Lighthouse performance metrics and measurable conversion lifts.'
    ],
    technologies: ['TypeScript', 'Python', 'FastAPI', 'Next.js', 'React', 'PostgreSQL', 'Redis', 'Docker', 'AWS', 'Cloudflare']
  },
  {
    period: '2021 — 2023',
    role: 'Full Stack Software Engineer',
    organization: 'CoreTech Digital Solutions',
    type: 'Work',
    description: 'Built customer-facing web platforms, RESTful APIs, and internal administrative tooling for enterprise clients.',
    achievements: [
      'Developed responsive React/TypeScript frontends integrated with Python and Node.js microservices.',
      'Implemented OAuth2 authentication, role-based authorization (RBAC), and payment gateway integrations with Stripe.',
      'Optimized database queries and added Redis caching layers, reducing API response times by up to 65% on heavy reporting endpoints.'
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Express', 'Redis', 'Tailwind CSS']
  },
  {
    period: '2017 — 2021',
    role: 'B.Sc. in Computer Science & Information Systems',
    organization: 'University Engineering Faculty',
    type: 'Education',
    description: 'Focused on distributed systems, database management systems, software engineering methodologies, and algorithm design.',
    achievements: [
      'Graduated with First Class Honors; awarded best capstone project for distributed task scheduling architecture.',
      'Served as student chapter lead for software engineering and open-source development seminars.'
    ]
  },
  {
    period: 'Professional Certifications',
    role: 'Cloud Architect & Security Accreditations',
    organization: 'AWS / Cloud Engineering',
    type: 'Milestone',
    description: 'Continuous professional development in cloud infrastructure, containerization, and secure systems design.',
    achievements: [
      'AWS Certified Solutions Architect (Associate)',
      'Certified Kubernetes Application Developer (CKAD) Foundation',
      'PostgreSQL Performance & Database Indexing Specialization'
    ]
  }
];
