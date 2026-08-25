import { StackCategory } from '../types';

export const stackData: StackCategory[] = [
  {
    name: 'Frontend Engineering',
    description: 'Component-driven, high-performance user interfaces focused on speed, accessibility, and intuitive interaction.',
    items: [
      { name: 'TypeScript', role: 'Type-safe frontend logic & contracts', level: 'Primary', useCase: 'Zero runtime type errors across all client interfaces.' },
      { name: 'React / Next.js', role: 'Modern UI framework & SSR / Static generation', level: 'Primary', useCase: 'Building accessible, SEO-optimized, sub-second web platforms.' },
      { name: 'Vanilla CSS / Tokens', role: 'Scalable design systems & zero-runtime CSS', level: 'Primary', useCase: 'Custom styling with design tokens and dark/light mode themes.' },
      { name: 'Tailwind CSS', role: 'Utility styling & rapid prototyping', level: 'Secondary', useCase: 'Clean, maintainable utility structure for fast component assembly.' }
    ]
  },
  {
    name: 'Backend Architecture',
    description: 'Resilient API services, message queues, and background workers engineered for high availability and low latency.',
    items: [
      { name: 'Python (FastAPI)', role: 'High-performance asynchronous REST APIs', level: 'Primary', useCase: 'Data processing pipelines, AI orchestrations, and high-concurrency microservices.' },
      { name: 'Node.js / Express', role: 'Event-driven servers & microservices', level: 'Primary', useCase: 'Real-time WebSocket endpoints and lightweight microservices.' },
      { name: 'Redis (BullMQ / Celery)', role: 'Distributed in-memory caching & task queues', level: 'Primary', useCase: 'Idempotency locks, background queues, rate limiting, and session caching.' },
      { name: 'REST & GraphQL', role: 'Contract-first API design', level: 'Primary', useCase: 'OpenAPI/Swagger documented endpoints with strict input validation.' }
    ]
  },
  {
    name: 'Data & Database Engineering',
    description: 'Normalized relational schemas, query tuning, audit trails, and transactional state machines.',
    items: [
      { name: 'PostgreSQL', role: 'Relational ACID persistence store', level: 'Primary', useCase: 'Complex relational modeling, indexing, foreign keys, and JSONB queries.' },
      { name: 'Supabase', role: 'PostgreSQL platform & Row-Level Security', level: 'Primary', useCase: 'Rapid backend provisioning with built-in auth and realtime subscriptions.' },
      { name: 'Prisma / Drizzle ORM', role: 'Type-safe database ORM & query builder', level: 'Secondary', useCase: 'Automated schema migrations and compile-time SQL safety.' },
      { name: 'TimescaleDB / PostGIS', role: 'Time-series & Geospatial extensions', level: 'Secondary', useCase: 'Field technician location telemetry and IoT sensor data.' }
    ]
  },
  {
    name: 'Cloud & Infrastructure',
    description: 'Containerized deployments, serverless edge functions, CDN caching, and automated CI/CD pipelines.',
    items: [
      { name: 'Docker', role: 'Containerization & reproducible environments', level: 'Primary', useCase: 'Packaging multi-service backends for deterministic cloud deployments.' },
      { name: 'Cloudflare (Workers / CDN)', role: 'Edge compute, DNS, and security proxy', level: 'Primary', useCase: 'Edge webhook signature verification, DDoS mitigation, and global CDN.' },
      { name: 'AWS (ECS / S3 / RDS)', role: 'Scalable cloud infrastructure', level: 'Primary', useCase: 'Reliable hosting for core databases, container tasks, and secure file storage.' },
      { name: 'Vercel / GitHub Actions', role: 'Continuous integration & deployment', level: 'Primary', useCase: 'Automated testing suites and zero-downtime atomic production deploys.' }
    ]
  },
  {
    name: 'Automation & Integrations',
    description: 'Fault-tolerant webhook bridges, AI document parsing, and third-party SaaS integrations.',
    items: [
      { name: 'Custom Webhook Bridges', role: 'Cryptographically signed event handlers', level: 'Primary', useCase: 'Handling high-volume carrier, payment, and ERP events with zero loss.' },
      { name: 'LLM Extraction (Claude / OpenAI)', role: 'Unstructured document to JSON parsing', level: 'Primary', useCase: 'Parsing complex multi-page invoices, receipts, and PDF contracts.' },
      { name: 'Zod / Pydantic', role: 'Deterministic runtime schema validation', level: 'Primary', useCase: 'Validating and enforcing mathematical checksums on all ingested data.' },
      { name: 'Stripe / HubSpot / Slack APIs', role: 'Business tool ecosystem connectors', level: 'Primary', useCase: 'Automating customer billing, CRM updates, and team notification channels.' }
    ]
  }
];
