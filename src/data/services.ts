import { ServiceItem } from '../types';

export const servicesData: ServiceItem[] = [
  {
    id: 'custom-websites',
    title: 'Custom Websites & Web Platforms',
    category: 'Websites',
    tagline: 'High-conversion digital storefronts and web experiences designed around revenue, speed, and business clarity.',
    overview: 'I engineer fast, bespoke web platforms that turn cold visitors into paying clients. Unlike generic agency templates bloated with fragile plugins, every system is custom-crafted for performance, UX flow, and measurable conversion.',
    problemSolved: [
      'Slow, bloated websites losing high-intent buyers (over 53% bounce on 3s+ load times).',
      'Confusing user journeys with vague copy and buried calls-to-action.',
      'Fragile WordPress/builder setups that break during traffic spikes.',
      'Disconnected lead forms that fail to sync with your CRM or sales pipeline.'
    ],
    whatIsIncluded: [
      'Custom architecture using Next.js / React / TypeScript (no generic page builder bloat)',
      'Sub-second load times & perfect 100/100 Core Web Vitals score optimization',
      'Conversion-engineered information architecture and editorial microcopy',
      'Responsive design across mobile, tablet, laptop, and ultra-wide displays',
      'Automated lead ingestion, analytics event tracking, and CRM routing',
      'Technical SEO foundation: semantic landmarks, OpenGraph, and Schema.org JSON-LD'
    ],
    howItDiffers: 'Templates focus on visual decoration. I build web systems as strategic business assets: every section, interactive element, and form field is positioned with clear conversion intent and backed by rock-solid frontend engineering.',
    engineeringApproach: 'Modular component architecture with design tokens, strict TypeScript types, server-side rendering or edge caching, and zero unnecessary runtime dependencies.',
    architectureExample: {
      title: 'High-Performance Web Platform Architecture',
      description: 'Static generation + Edge SSR + Headless content management + Real-time CRM ingestion.',
      nodes: [
        {
          id: 'visitor',
          label: 'Global Visitors',
          sublabel: 'Desktop & Mobile',
          type: 'client',
          tech: 'Modern Browsers',
          details: 'Visitors accessing ultra-fast edge-delivered pages in <600ms worldwide.'
        },
        {
          id: 'edge-cdn',
          label: 'Edge Network / CDN',
          sublabel: 'Global Edge Cache',
          type: 'cache',
          tech: 'Vercel / Cloudflare Edge',
          details: 'Pre-rendered static HTML and optimized WebP/SVG assets cached globally.'
        },
        {
          id: 'lead-handler',
          label: 'Edge API Handler',
          sublabel: 'Form & Lead Gateway',
          type: 'api',
          tech: 'TypeScript Serverless',
          details: 'Validates submissions, prevents bot spam, and forwards to CRM webhooks.'
        },
        {
          id: 'crm-bridge',
          label: 'CRM & Notification Hub',
          sublabel: 'Sales Pipeline',
          type: 'integration',
          tech: 'HubSpot / Notion / Slack',
          details: 'Instant Slack notification to founders and automated lead enrichment.'
        }
      ],
      connections: [
        { from: 'visitor', to: 'edge-cdn', label: 'Instant View' },
        { from: 'visitor', to: 'lead-handler', label: 'Submit Details' },
        { from: 'lead-handler', to: 'crm-bridge', label: 'Enrich & Alert' }
      ]
    },
    deliverables: [
      'Production-ready, responsive web application with source code and repository access',
      'Custom design system with tokens for colors, typography, and UI components',
      'Configured analytics suite (conversion goals, event tracking, heatmaps)',
      'Automated CI/CD deployment pipeline with continuous preview builds',
      'Technical documentation and handover walkthrough'
    ],
    relatedCaseStudySlug: 'vanguard'
  },
  {
    id: 'workflow-automation',
    title: 'Workflow Automation & System Integrations',
    category: 'Automations',
    tagline: 'Eliminate manual data entry, connect disconnected software tools, and streamline daily operations.',
    overview: 'Your team should not spend hours manually moving information between email inboxes, spreadsheets, accounting software, and CRMs. I architect robust, automated pipelines that handle repetitive operational tasks with zero errors.',
    problemSolved: [
      'Employees wasting 15–20 hours weekly on manual copy-pasting and document formatting.',
      'Critical customer follow-ups and leads falling through the cracks.',
      'Siloed software tools that do not talk to each other.',
      'Costly human errors in invoicing, reporting, and fulfillment workflows.'
    ],
    whatIsIncluded: [
      'End-to-end audit of current manual bottlenecks and data handoffs',
      'Custom webhook listeners and event-driven API bridges',
      'AI-assisted structured extraction for documents, invoices, and contracts',
      'Idempotent execution with automated retry logic and dead-letter exception queues',
      'Slack/Teams operational alert centers for human-in-the-loop approvals',
      'Live audit logging dashboard for complete operational visibility'
    ],
    howItDiffers: 'Most automations are brittle no-code recipes that break silently on unexpected inputs. I engineer fault-tolerant integration pipelines with cryptographic verification, schema validation (Zod/Pydantic), and automated error routing.',
    engineeringApproach: 'Decoupled event architectures, queue-backed background workers, structured schema verification, and deterministic error handling.',
    architectureExample: {
      title: 'Event-Driven Operational Automation Pipeline',
      description: 'Webhook ingress → Payload Validation → AI Document Extraction → ERP Sync → Exception Handling.',
      nodes: [
        {
          id: 'trigger-source',
          label: 'Trigger Events',
          sublabel: 'Email / Webhook / Form',
          type: 'client',
          tech: 'Inbound Webhooks',
          details: 'Incoming files, order notifications, or customer inquiries.'
        },
        {
          id: 'queue-broker',
          label: 'Reliable Task Queue',
          sublabel: 'Message Broker',
          type: 'worker',
          tech: 'Redis / BullMQ',
          details: 'Guarantees execution even if downstream APIs experience temporary downtime.'
        },
        {
          id: 'transformation-node',
          label: 'Transformation & AI Engine',
          sublabel: 'Schema & AI Logic',
          type: 'api',
          tech: 'Node.js / Claude / Zod',
          details: 'Extracts data, computes business rules, and validates types.'
        },
        {
          id: 'downstream-sync',
          label: 'Downstream Sync Target',
          sublabel: 'ERP / Database / CRM',
          type: 'integration',
          tech: 'QuickBooks / Salesforce / Supabase',
          details: 'Atomic updates into core business software.'
        }
      ],
      connections: [
        { from: 'trigger-source', to: 'queue-broker', label: 'Queue Job' },
        { from: 'queue-broker', to: 'transformation-node', label: 'Process' },
        { from: 'transformation-node', to: 'downstream-sync', label: 'Commit' }
      ]
    },
    deliverables: [
      'Fully deployed and tested integration pipelines',
      'Interactive exception handling and alert notifications via Slack or email',
      'Schema contracts and automated testing suites for edge payloads',
      'Comprehensive architecture diagrams and operational playbook'
    ],
    relatedCaseStudySlug: 'docustream'
  },
  {
    id: 'backend-systems',
    title: 'Backend Systems & API Architecture',
    category: 'Backend Systems',
    tagline: 'Reliable, secure APIs, relational database schemas, and background services that power your core operations.',
    overview: 'A robust digital product is only as good as its underlying engine. I design and build production-ready backend architectures: normalized database models, secure REST/GraphQL APIs, asynchronous background queues, and cloud deployments.',
    problemSolved: [
      'Database bottlenecks causing lag and timeouts during traffic spikes.',
      'Unstructured or undocumented APIs that make frontend and mobile development slow and painful.',
      'Security risks, unauthenticated endpoints, and lack of role-based access control.',
      'Data corruption and race conditions from uncoordinated background tasks.'
    ],
    whatIsIncluded: [
      'High-performance API services built with Python (FastAPI) or TypeScript (Node.js)',
      'Relational database architecture, migrations, and index optimization (PostgreSQL / Supabase)',
      'Authentication, JWT/OAuth2 protocols, and granular role-based permissions (RBAC)',
      'Asynchronous task workers, caching layers (Redis), and event streaming',
      'Containerized deployments with Docker, AWS, or Cloudflare infrastructure',
      'OpenAPI/Swagger interactive documentation for smooth team collaboration'
    ],
    howItDiffers: 'I build backends with maintainability and operational resilience as first principles. Clean boundaries, strong typing, strict idempotency, and thorough observability mean your team spends time growing the business, not fighting fires.',
    engineeringApproach: 'Layered architecture (Controller → Service → Repository), database transactions for state transitions, comprehensive automated integration tests, and structured telemetry.',
    architectureExample: {
      title: 'Scalable Microservices & Queue Architecture',
      description: 'API Gateway → Service Layer → Worker Queue → ACID Database + Cache.',
      nodes: [
        {
          id: 'api-clients',
          label: 'Client Applications',
          sublabel: 'Web, Mobile, Third-Party',
          type: 'client',
          tech: 'HTTPS / WSS',
          details: 'Frontend apps and external partners consuming API endpoints.'
        },
        {
          id: 'backend-api',
          label: 'Core REST/GraphQL API',
          sublabel: 'FastAPI / Express',
          type: 'api',
          tech: 'Python / TypeScript',
          details: 'Handles auth, input validation, and business logic execution.'
        },
        {
          id: 'redis-cache',
          label: 'Cache & Rate Limiting',
          sublabel: 'In-Memory Store',
          type: 'cache',
          tech: 'Redis',
          details: 'Sub-millisecond session state and throttled endpoint limits.'
        },
        {
          id: 'primary-db',
          label: 'Relational Database',
          sublabel: 'Persistent Storage',
          type: 'database',
          tech: 'PostgreSQL',
          details: 'Normalized relational schema with foreign key integrity and audit logs.'
        }
      ],
      connections: [
        { from: 'api-clients', to: 'backend-api', label: 'Auth Token' },
        { from: 'backend-api', to: 'redis-cache', label: 'Cache Query' },
        { from: 'backend-api', to: 'primary-db', label: 'ACID Query' }
      ]
    },
    deliverables: [
      'Fully containerized backend codebase with Docker and environment configurations',
      'Automated database migration scripts and seeded test fixtures',
      'Interactive OpenAPI documentation with automated endpoint testing',
      'Cloud deployment setup with automated health checks and log monitoring'
    ],
    relatedCaseStudySlug: 'omniflow'
  },
  {
    id: 'business-tools',
    title: 'Custom Internal Business Tools',
    category: 'Business Tools',
    tagline: 'Tailored administrative panels, operations dashboards, and workflow software built around your exact company process.',
    overview: 'Off-the-shelf software forces your team to bend its workflows around rigid templates. I build custom internal web applications and operations tools that mirror exactly how your company works, unlocking rapid operational speed.',
    problemSolved: [
      'Teams juggling 10 different SaaS tools with disconnected customer records.',
      'Lack of real-time visibility into inventory, orders, customer statuses, and KPIs.',
      'Manual, error-prone spreadsheets that break when multiple team members edit them.',
      'Slow onboarding for new employees due to confusing, fragmented tooling.'
    ],
    whatIsIncluded: [
      'Specialized administration portals and role-based staff dashboards',
      'Custom customer support and dispatch management software',
      'Real-time data visualization, telemetry charts, and automated CSV/PDF report generators',
      'Offline-first progressive web apps (PWAs) for field teams with automatic sync',
      'Fine-grained access controls allowing specific visibility per department or role',
      'Full audit trails recording who changed what and when'
    ],
    howItDiffers: 'Generic internal tool platforms come with high monthly per-seat licensing fees and severe customization limits. A custom-engineered tool is an owned intellectual property asset with zero seat fees and infinite flexibility.',
    engineeringApproach: 'Ergonomic, high-density UI components designed for keyboard speed, optimistic state updates for instant perceived performance, and secure API backends.',
    architectureExample: {
      title: 'Internal Operations Dashboard & Live Telemetry',
      description: 'Real-time WebSocket connection + Role-based permissions + Data export engine.',
      nodes: [
        {
          id: 'staff-portal',
          label: 'Internal Staff Portal',
          sublabel: 'Role-Based Dashboard',
          type: 'client',
          tech: 'React / TypeScript',
          details: 'High-density operations dashboard with keyboard shortcuts and filter states.'
        },
        {
          id: 'auth-layer',
          label: 'RBAC Authorization',
          sublabel: 'Security Layer',
          type: 'api',
          tech: 'JWT + Row-Level Security',
          details: 'Restricts data access based on user role (Admin, Dispatcher, Field Tech).'
        },
        {
          id: 'realtime-broker',
          label: 'Realtime Data Bus',
          sublabel: 'WebSockets / SSE',
          type: 'worker',
          tech: 'Supabase Realtime',
          details: 'Pushes live order changes and driver location updates without page refreshes.'
        },
        {
          id: 'enterprise-db',
          label: 'Operational Data Store',
          sublabel: 'Transactional Store',
          type: 'database',
          tech: 'PostgreSQL + PostGIS',
          details: 'Houses customer records, geo-locations, and immutable audit logs.'
        }
      ],
      connections: [
        { from: 'staff-portal', to: 'auth-layer', label: 'Verify Role' },
        { from: 'auth-layer', to: 'realtime-broker', label: 'Subscribe' },
        { from: 'realtime-broker', to: 'enterprise-db', label: 'Live Stream' }
      ]
    },
    deliverables: [
      'Complete web application with responsive UI for desktop and tablet usage',
      'Role-based authentication system with user management console',
      'Automated database backup and point-in-time recovery configuration',
      'Staff training documentation and video walkthroughs'
    ],
    relatedCaseStudySlug: 'opsmatrix'
  }
];

const SERVICE_ID_ALIASES: Record<string, string> = {
  'automations': 'workflow-automation'
};

/**
 * Resolves a service capability by ID or canonical alias.
 * Returns undefined if no matching service exists (no implicit fallback).
 */
export function getServiceById(id: string | undefined | null): ServiceItem | undefined {
  if (!id) return undefined;
  const normalized = id.trim().toLowerCase();
  
  // 1. Direct ID match
  const directMatch = servicesData.find((s) => s.id.toLowerCase() === normalized);
  if (directMatch) return directMatch;
  
  // 2. Known alias resolution
  const mappedId = SERVICE_ID_ALIASES[normalized];
  if (mappedId) {
    return servicesData.find((s) => s.id.toLowerCase() === mappedId);
  }
  
  return undefined;
}

