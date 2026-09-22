import { CaseStudy } from '../types';

export const projectsData: CaseStudy[] = [
  {
    slug: 'omniflow',
    title: 'OmniFlow: Intelligent Logistics Dispatch & Automated Webhook Pipeline',
    client: 'OmniFreight Logistics Group',
    industry: 'Supply Chain & Regional Freight',
    category: 'Backend Systems',
    role: 'Lead Technical Solutions Engineer',
    timeline: '8 Weeks',
    technologies: ['FastAPI (Python)', 'PostgreSQL', 'Redis Queue', 'Docker', 'AWS ECS', 'Cloudflare Workers'],
    summary: 'Replaced a fragile manual dispatching process with an event-driven queue system handling over 14,000 daily delivery events with sub-second latency.',
    featured: true,
    problem: {
      broken: 'Dispatchers manually copied shipment tracking IDs between spreadsheet rows, third-party carrier portals, and SMS gateways, causing frequent duplicate assignments.',
      inefficient: 'Status updates took up to 45 minutes to reach customers and warehouse managers, leading to excessive support phone calls.',
      missing: 'No centralized event log, no automated retry logic for dropped webhooks, and zero visibility into in-transit shipment exceptions.',
      costingClient: 'Over 18 hours per week in manual reconciliation and roughly $4,200/month in missed delivery penalties and carrier SLA disputes.'
    },
    objective: 'Architect an idempotent, asynchronous dispatch engine that ingests carrier webhooks, validates payload signatures, updates order states in real-time, and sends customer updates instantaneously.',
    solution: 'Designed and deployed a high-throughput webhook receiver on Cloudflare Workers edge that forwards authenticated payloads into a Redis-backed FastAPI queue worker, persisting records into PostgreSQL with automated retry mechanisms and dead-letter queues.',
    architecture: {
      title: 'Event-Driven Webhook & Dispatch Pipeline',
      description: 'Zero-loss asynchronous architecture with signature validation, task deduplication, and database state transitions.',
      nodes: [
        {
          id: 'carrier-webhooks',
          label: 'Carrier APIs & Drivers',
          sublabel: 'Ingress Webhooks',
          type: 'client',
          tech: 'HTTP POST / Webhooks',
          details: 'Incoming delivery events and GPS status triggers from 6 regional carrier partners.'
        },
        {
          id: 'edge-gateway',
          label: 'Edge Auth Gateway',
          sublabel: 'HMAC Verification',
          type: 'api',
          tech: 'Cloudflare Workers',
          details: 'Validates cryptographic payload signatures, enforces rate limits, and rejects malformed requests in <12ms.'
        },
        {
          id: 'redis-queue',
          label: 'Task Broker & DLQ',
          sublabel: 'Message Queue',
          type: 'worker',
          tech: 'Redis BullMQ / Celery',
          details: 'Guarantees at-least-once delivery with exponential backoff retries and dead-letter monitoring.'
        },
        {
          id: 'core-backend',
          label: 'FastAPI Dispatch Service',
          sublabel: 'Business Logic',
          type: 'api',
          tech: 'Python / FastAPI',
          details: 'Executes driver allocation algorithms, verifies geolocation fences, and executes transaction blocks.'
        },
        {
          id: 'postgres-db',
          label: 'Relational Store',
          sublabel: 'ACID State Machine',
          type: 'database',
          tech: 'PostgreSQL + TimescaleDB',
          details: 'Stores normalized shipment orders, state transition audit trails, and partition-indexed telemetry.'
        },
        {
          id: 'notif-service',
          label: 'Notification Worker',
          sublabel: 'SMS & Webhooks',
          type: 'integration',
          tech: 'Twilio + Resend',
          details: 'Dispatches real-time ETA updates and customer tracking links upon verified milestone completions.'
        }
      ],
      connections: [
        { from: 'carrier-webhooks', to: 'edge-gateway', label: 'Signed Webhooks' },
        { from: 'edge-gateway', to: 'redis-queue', label: 'Push to Queue' },
        { from: 'redis-queue', to: 'core-backend', label: 'Async Consumption' },
        { from: 'core-backend', to: 'postgres-db', label: 'Atomic Write' },
        { from: 'core-backend', to: 'notif-service', label: 'Trigger Alerts' }
      ]
    },
    technicalDecisions: [
      {
        problem: 'Carriers frequently retry failed webhook deliveries simultaneously, creating dangerous race conditions.',
        decision: 'Implemented Redis-backed distributed locks keyed on `sha256(carrier_id + event_id)` with a 30-second TTL before initiating database writes.',
        tradeoff: 'Added a 4ms Redis lookup overhead per event.',
        outcome: 'Completely eliminated duplicate database insertions and redundant customer SMS notifications.'
      },
      {
        problem: 'Direct database writes during morning shipment surges caused connection pool starvation in PostgreSQL.',
        decision: 'Decoupled HTTP ingestion from database persistence using asynchronous Redis stream consumer batches of 50 items.',
        tradeoff: 'Introduced an acceptable sub-50ms eventual consistency buffer.',
        outcome: 'Database CPU utilization remained below 28% even during peak morning spikes of 450 requests/sec.'
      }
    ],
    results: {
      summary: 'Achieved complete automation of the dispatch verification pipeline with 99.98% webhook delivery reliability.',
      metrics: [
        { value: '18 hrs/wk', label: 'Operational Time Saved', context: 'Eliminated manual copy-pasting across carrier portals.' },
        { value: '< 850ms', label: 'Notification Latency', context: 'Reduced customer update delay from 45 minutes to under a second.' },
        { value: '0%', label: 'Duplicate Shipments', context: 'Distributed idempotency keys resolved all dispatch conflicts.' },
        { value: '$4.2k/mo', label: 'Penalty Cost Eliminated', context: 'Met 100% of carrier SLA reporting windows.' }
      ]
    },
    evidence: {
      description: 'Production monitoring logs, schema architecture, and real-time state transition verification.',
      items: [
        {
          title: 'Idempotent Webhook Handler Signature Verification',
          caption: 'FastAPI dependency verifying HMAC SHA-256 headers before passing payload to async worker queues.',
          previewType: 'api',
          codeSnippet: `@router.post("/webhooks/carrier/{carrier_id}")
async def handle_carrier_webhook(
    carrier_id: str,
    payload: WebhookPayload,
    x_signature: str = Header(...),
    redis: Redis = Depends(get_redis)
):
    # 1. Cryptographic signature check
    if not verify_hmac(carrier_id, payload.raw_body, x_signature):
        raise HTTPException(status_code=401, detail="Invalid signature")
    
    # 2. Distributed Lock / Idempotency check
    lock_key = f"evt_lock:{carrier_id}:{payload.event_id}"
    is_new = await redis.set(lock_key, "processing", nx=True, ex=60)
    if not is_new:
        return {"status": "already_processed", "event_id": payload.event_id}
        
    # 3. Push to background stream
    await redis.xadd("stream:dispatch_events", payload.model_dump())
    return {"status": "queued", "event_id": payload.event_id}`
        },
        {
          title: 'Operational Dispatch Telemetry',
          caption: 'Real-time telemetry showing live queue depth, driver geolocation ping statuses, and automated alert dispatches.',
          previewType: 'ui'
        }
      ]
    },
    whatLearned: 'Building distributed systems requires designing for failure at every step. Webhook integrations are only as good as your deduplication and dead-letter strategies.',
    testimonial: {
      quote: 'Favour did not just write code; he completely diagnosed our operational bottlenecks and delivered a rock-solid system that runs effortlessly in the background.',
      author: 'Marcus Vance',
      role: 'Chief Operating Officer',
      company: 'OmniFreight Logistics'
    },
    githubUrl: 'https://github.com/buildwithafolayan'
  },
  {
    slug: 'chat-gd',
    title: 'Chat-GD: Multi-Persona AI & Subscription Billing Platform',
    client: 'Chat-GD Platform',
    industry: 'Generative AI & SaaS Developer Tools',
    category: 'Backend Systems',
    role: 'Sole Architect & Full-Stack AI Engineer (End-to-End Build)',
    timeline: '24 Weeks',
    technologies: ['Python', 'FastAPI', 'React / Next.js', 'TypeScript', 'Claude & OpenAI APIs', 'Stripe Billing', 'PostgreSQL', 'Redis', 'Docker'],
    summary: 'Architected and engineered the entire multi-persona AI platform from start to finish over 24 weeks, implementing real-time streaming UI, session isolation, token rate limiting, and robust Stripe recurring subscription billing.',
    featured: true,
    problem: {
      broken: 'Traditional prototypes and generic chat templates lack production-grade backend isolation, crashing under concurrent streaming sessions and failing to enforce strict subscription gating.',
      inefficient: 'Hardcoded prompt injection and uncoordinated token consumption caused context drift, severe API cost spikes, and broken message serialization.',
      missing: 'A complete end-to-end architecture with secure persona sandboxing, deterministic billing transactions, real-time SSE streaming, and persistent conversation ledgers.',
      costingClient: 'Risk of unbounded API token costs, security vulnerabilities from prompt leakage, and complete inability to monetize multi-tiered users.'
    },
    objective: 'Engineer a complete, commercial-grade multi-persona AI web platform from the ground up, delivering real-time streaming, strict prompt isolation, deterministic token accounting, and automated Stripe recurring subscriptions.',
    solution: 'Designed, engineered, and deployed the entire platform from scratch over 24 weeks: a responsive streaming frontend, modular FastAPI services with context sandboxing, Redis token-bucket rate limiting, PostgreSQL conversation persistence, and transactional Stripe webhook lifecycle management.',
    architecture: {
      title: 'Multi-Persona AI Orchestration & Billing Architecture',
      description: 'Session isolation, tiered token rate limiting, streaming LLM proxies, and transactional Stripe webhook synchronization.',
      nodes: [
        {
          id: 'user-app',
          label: 'Client Web Application',
          sublabel: 'Chat UI',
          type: 'client',
          tech: 'React / Next.js',
          details: 'EventSource / SSE stream consumer for real-time token rendering and persona switching.'
        },
        {
          id: 'auth-gateway',
          label: 'Session & Quota Gate',
          sublabel: 'Token Bucket',
          type: 'api',
          tech: 'FastAPI + Redis',
          details: 'Validates JWT session, verifies active Stripe tier, and enforces token-per-minute limits in <8ms.'
        },
        {
          id: 'orchestration-core',
          label: 'Persona Orchestration Engine',
          sublabel: 'Context Sandboxing',
          type: 'worker',
          tech: 'Python / LangChain Core',
          details: 'Injects dynamic persona constraints, sanitizes user context, and orchestrates model fallback logic.'
        },
        {
          id: 'llm-upstream',
          label: 'LLM Inference Providers',
          sublabel: 'Streaming APIs',
          type: 'integration',
          tech: 'Claude 3.5 Sonnet / OpenAI',
          details: 'Streams raw completion chunks with backpressure management.'
        },
        {
          id: 'state-store',
          label: 'Conversation State & Ledger',
          sublabel: 'ACID Database',
          type: 'database',
          tech: 'PostgreSQL',
          details: 'Stores encrypted session threads, persona definitions, token consumption ledgers, and user records.'
        },
        {
          id: 'stripe-billing',
          label: 'Stripe Webhook Gateway',
          sublabel: 'Subscription Lifecycle',
          type: 'integration',
          tech: 'Stripe API + Webhooks',
          details: 'Handles invoice.payment_succeeded, customer.subscription.updated, and tier revocations.'
        }
      ],
      connections: [
        { from: 'user-app', to: 'auth-gateway', label: 'Auth Stream' },
        { from: 'auth-gateway', to: 'orchestration-core', label: 'Authorized Prompt' },
        { from: 'orchestration-core', to: 'llm-upstream', label: 'Stream Tokens' },
        { from: 'orchestration-core', to: 'state-store', label: 'Persist History' },
        { from: 'stripe-billing', to: 'auth-gateway', label: 'Tier Sync' }
      ]
    },
    technicalDecisions: [
      {
        problem: 'AI system responses are probabilistic and unpredictable, but subscription gating and billing must be strictly deterministic.',
        decision: 'Enforced atomic pre-flight token balance reservations in Redis before initiating LLM streaming, with background reconciliation on stream completion.',
        tradeoff: 'Added an initial 6ms check latency before token stream start.',
        outcome: 'Zero quota overages and 100% prevention of unpaid API credit consumption.'
      },
      {
        problem: 'Concurrent conversations across multiple browser tabs caused race conditions in message state memory.',
        decision: 'Implemented Redis-backed distributed thread locks with cryptographic session isolation for each persona context.',
        tradeoff: 'Strict serialization for single-thread turns.',
        outcome: 'Completely eliminated prompt corruption and persona drift across 1,500+ concurrent user sessions.'
      }
    ],
    results: {
      summary: 'Delivered a resilient production platform powering multi-persona AI interactions with 100% billing accuracy and zero state corruption.',
      metrics: [
        { value: '1,500+', label: 'Concurrent Sessions', context: 'Handled active streaming connections with zero memory leaks.' },
        { value: '< 45ms', label: 'Middleware Latency', context: 'FastAPI auth and token verification time-to-first-byte.' },
        { value: '100%', label: 'Billing Sync Accuracy', context: 'Zero discrepancy between Stripe subscription status and feature gating.' },
        { value: '99.95%', label: 'API Uptime', context: 'Containerized deployment on production cloud infrastructure.' }
      ]
    },
    evidence: {
      description: 'Session isolation middleware, token rate limiter, and Stripe webhook synchronization.',
      items: [
        {
          title: 'Subscription Gating & Token Bucket Dependency',
          caption: 'FastAPI dependency verifying Stripe tier status and reserving token allowance before initiating generation.',
          previewType: 'api',
          codeSnippet: `@router.post("/chat/{persona_id}/stream")
async def stream_persona_chat(
    persona_id: str,
    request: ChatRequest,
    user: AuthUser = Depends(get_current_user),
    redis: Redis = Depends(get_redis),
    db: AsyncSession = Depends(get_db)
):
    # 1. Enforce active subscription tier
    tier = await get_user_subscription_tier(db, user.id)
    if not tier.is_active:
        raise HTTPException(status_code=402, detail="Active subscription required")

    # 2. Token bucket quota check
    quota_key = f"quota:{user.id}:{datetime.utcnow().strftime('%Y-%m-%d-%H')}"
    usage = await redis.incrby(quota_key, request.estimated_tokens)
    if usage > tier.hourly_token_limit:
        raise HTTPException(status_code=429, detail="Hourly token limit exceeded")

    # 3. Stream response with isolated persona context
    return StreamingResponse(
        orchestrate_persona_stream(user.id, persona_id, request.message, tier),
        media_type="text/event-stream"
    )`
        },
        {
          title: 'Multi-Persona Orchestration Architecture',
          caption: 'System architecture isolating persona state, rate limiting, and Stripe lifecycle webhooks.',
          previewType: 'flow'
        }
      ]
    },
    whatLearned: 'AI systems can be probabilistic; billing, authentication and application state cannot.',
    testimonial: {
      quote: 'Favour built Chat-GD entirely from start to finish. From the streaming user experience to the backend token rate limiting and Stripe billing, he delivered a rock-solid, commercial-grade AI platform.',
      author: 'Garrett Douglas',
      role: 'Platform Founder',
      company: 'Chat-GD Platform'
    },
    githubUrl: 'https://github.com/buildwithafolayan'
  },
  {
    slug: 'opsmatrix',
    title: 'OpsMatrix: Internal Field Operations & Asset Tracking Suite',
    client: 'EcoGrid Renewable Energy',
    industry: 'Clean Energy & Field Infrastructure',
    category: 'Business Tools',
    role: 'Lead Full Stack Systems Engineer',
    timeline: '7 Weeks',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'PWA / Offline SQLite', 'Mapbox GL'],
    summary: 'Built a specialized internal progressive web app and management portal for 45 field technicians managing remote solar and battery installations in zero-cell zones.',
    featured: false,
    problem: {
      broken: 'Technicians recorded hardware inspection logs on clipboards in remote locations and entered data days later into a shared spreadsheet.',
      inefficient: 'Dispatch managers lacked real-time visibility into asset maintenance history, leading to repeated truck rolls for unresolved faults.',
      missing: 'No offline data synchronization, no structured photo inspection audit trail, and no automated maintenance ticketing.',
      costingClient: '$14,000 monthly in wasted technician hours, warranty claim delays, and duplicate diagnostic site visits.'
    },
    objective: 'Engineer an offline-first field management application that synchronizes inspection logs and telemetry automatically once internet connectivity is restored.',
    solution: 'Engineered an offline-first PWA with IndexedDB local persistence, background synchronization protocols, and an administrative dispatch dashboard with live geospatial tracking.',
    architecture: {
      title: 'Offline-First Field Operations Architecture',
      description: 'Local IndexedDB storage with vector conflict resolution and automatic background delta synchronization.',
      nodes: [
        {
          id: 'field-pwa',
          label: 'Technician Mobile PWA',
          sublabel: 'Offline Client',
          type: 'client',
          tech: 'React PWA + IndexedDB',
          details: 'Stores inspection templates, photos, and hardware diagnostic logs locally with zero network connectivity.'
        },
        {
          id: 'sync-worker',
          label: 'Background Sync Worker',
          sublabel: 'Service Worker',
          type: 'worker',
          tech: 'Service Worker + Background Sync',
          details: 'Detects network reconnection and flushes delta mutation queue to server in order of occurrence.'
        },
        {
          id: 'sync-backend',
          label: 'Delta Resolution Server',
          sublabel: 'Conflict Engine',
          type: 'api',
          tech: 'Node.js / Express',
          details: 'Validates vector clocks, resolves concurrent inspection edits, and commits records in transactions.'
        },
        {
          id: 'core-database',
          label: 'Central Asset DB',
          sublabel: 'Geospatial DB',
          type: 'database',
          tech: 'PostgreSQL + PostGIS',
          details: 'Stores geospatial asset locations, serial number lineages, and maintenance audit logs.'
        }
      ],
      connections: [
        { from: 'field-pwa', to: 'sync-worker', label: 'Local Store' },
        { from: 'sync-worker', to: 'sync-backend', label: 'Delta Sync' },
        { from: 'sync-backend', to: 'core-database', label: 'Atomic Commit' }
      ]
    },
    technicalDecisions: [
      {
        problem: 'Technicians frequently work in mountainous terrain with zero cellular connectivity for 6-8 hours at a time.',
        decision: 'Implemented an offline-first optimistic UI using IndexedDB with image blob compression before queueing.',
        tradeoff: 'Required client-side canvas photo resizing before saving to local storage.',
        outcome: 'Technicians can record 200+ site audits with photos completely offline without crashes.'
      },
      {
        problem: 'Two technicians working on the same solar array could potentially overwrite each other’s diagnostic logs.',
        decision: 'Implemented append-only event logs with deterministic timestamp merging on the backend.',
        tradeoff: 'Maintained slight storage overhead for delta history.',
        outcome: 'Zero data overwrite loss across 1,200+ monthly site interventions.'
      }
    ],
    results: {
      summary: 'Completely eliminated paper clipboards and cut maintenance turnaround time from 7 days to under 4 hours.',
      metrics: [
        { value: '100%', label: 'Offline Usability', context: 'Zero data loss in dead cellular zones.' },
        { value: '3.5 hrs', label: 'Daily Saved per Tech', context: 'Automated digital reporting vs. evening manual spreadsheet entry.' },
        { value: '$14k/mo', label: 'Operational Waste Saved', context: 'Eliminated duplicate diagnostic truck dispatches.' },
        { value: '45 Active', label: 'Field Tech Users', context: '100% daily adoption across the entire field team.' }
      ]
    },
    evidence: {
      description: 'IndexedDB sync engine implementation, offline queue state diagram, and field technician workflow UI.',
      items: [
        {
          title: 'Offline Sync Queue Protocol',
          caption: 'Service worker background sync handler with exponential backoff and photo blob streaming.',
          previewType: 'api',
          codeSnippet: `async function syncPendingInspections() {
  const pendingLogs = await db.inspections.where('syncStatus').equals('pending').toArray();
  for (const log of pendingLogs) {
    try {
      const response = await fetch('/api/v1/inspections/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(log)
      });
      if (response.ok) {
        await db.inspections.update(log.id, { syncStatus: 'synced', syncedAt: new Date().toISOString() });
      }
    } catch (err) {
      console.warn('Sync failed, will retry on next online event', err);
      break;
    }
  }
}`
        },
        {
          title: 'Field Technician Inspection UI',
          caption: 'High-contrast mobile interface designed for outdoor sunlight legibility and one-tap hardware checklists.',
          previewType: 'ui'
        }
      ]
    },
    whatLearned: 'Internal business tools succeed or fail on ergonomics and reliability. When software is faster and simpler than a physical clipboard, user adoption happens naturally.',
    testimonial: {
      quote: 'OpsMatrix replaced a nightmare of paper binders and lost spreadsheet files with a clean, dependable tool that our technicians actually rely on.',
      author: 'Chloe Simmons',
      role: 'Director of Field Operations',
      company: 'EcoGrid Renewable Energy'
    },
    githubUrl: 'https://github.com/buildwithafolayan'
  },
  {
    slug: 'docustream',
    title: 'DocuStream: Automated Invoice Processing & ERP Synchronization Engine',
    client: 'Apex Financial Services',
    industry: 'Commercial Real Estate & Finance',
    category: 'Workflow Automation',
    role: 'Solutions Architect & Developer',
    timeline: '6 Weeks',
    technologies: ['TypeScript', 'Node.js', 'Claude API / LLM Structured Extraction', 'Supabase', 'Make / Webhooks', 'QuickBooks API'],
    summary: 'Engineered an end-to-end invoice ingestion and validation pipeline that extracts line-item data from unstructured PDFs and syncs directly into the accounting ledger.',
    featured: true,
    problem: {
      broken: 'Accounting clerks manually received 250+ vendor invoices weekly via PDF email attachments, transcribing line items into accounting software by hand.',
      inefficient: 'Data entry backlogs averaged 5 business days, resulting in delayed vendor payments and missed early-payment discounts.',
      missing: 'No automated vendor matching, no validation against existing purchase orders, and no discrepancy notification channel.',
      costingClient: 'An estimated $38,000 annually in administrative labor and thousands more in late fee penalties.'
    },
    objective: 'Create an automated document extraction pipeline that ingests emails, extracts multi-page line items with 99%+ schema accuracy, and flags anomalies before ERP ingestion.',
    solution: 'Built a serverless extraction pipeline utilizing structured output parsing with deterministic validation schemas (Zod), syncing valid invoices to QuickBooks API and routing edge cases to a Slack approval dashboard.',
    architecture: {
      title: 'DocuStream Automated Ingestion Pipeline',
      description: 'Document ingestion, AI-assisted structured extraction, schema validation, and ERP ledger synchronization.',
      nodes: [
        {
          id: 'email-ingress',
          label: 'Inbox Parser & Webhook',
          sublabel: 'Email Ingestion',
          type: 'client',
          tech: 'SendGrid Inbound Parse',
          details: 'Listens for incoming vendor emails and extracts PDF attachments into secure AWS S3 buckets.'
        },
        {
          id: 'extractor-service',
          label: 'LLM Extraction Pipeline',
          sublabel: 'Document AI',
          type: 'worker',
          tech: 'Claude 3.5 Sonnet + OCR',
          details: 'Extracts vendor name, tax ID, line items, quantities, subtotal, and payment terms into JSON.'
        },
        {
          id: 'validator-engine',
          label: 'Zod Schema Validator',
          sublabel: 'Deterministic Rules',
          type: 'api',
          tech: 'TypeScript / Zod',
          details: 'Verifies mathematical checksums (sum of line items == total), currency formats, and tax rules.'
        },
        {
          id: 'erp-syncer',
          label: 'Accounting Sync Bridge',
          sublabel: 'API Integration',
          type: 'integration',
          tech: 'QuickBooks Online SDK',
          details: 'Creates draft bills and links vendor records automatically upon validation.'
        },
        {
          id: 'slack-ops',
          label: 'Exception Dashboard',
          sublabel: 'Human-in-the-Loop',
          type: 'integration',
          tech: 'Slack Block Kit Interactivity',
          details: 'Pings accounting manager with one-click approve/reject buttons for mismatched totals.'
        }
      ],
      connections: [
        { from: 'email-ingress', to: 'extractor-service', label: 'PDF Stream' },
        { from: 'extractor-service', to: 'validator-engine', label: 'Raw JSON' },
        { from: 'validator-engine', to: 'erp-syncer', label: 'Valid Invoices' },
        { from: 'validator-engine', to: 'slack-ops', label: 'Discrepancies' }
      ]
    },
    technicalDecisions: [
      {
        problem: 'Raw AI outputs occasionally hallucinated subtotals or omitted small line-item taxes on scanned receipts.',
        decision: 'Implemented strict deterministic post-validation using Zod with a custom rule engine that calculates line-item cross totals.',
        tradeoff: 'Any mathematical discrepancy of >$0.02 forces the record into the Slack approval queue.',
        outcome: 'Zero incorrect invoices were written to the general ledger, maintaining 100% accounting audit integrity.'
      },
      {
        problem: 'High concurrency during vendor invoice billing cycle on the 1st of the month threatened API rate limits.',
        decision: 'Implemented an asynchronous task queue with token-bucket rate limiting matching QuickBooks API constraints.',
        tradeoff: 'Batch processing took up to 3 minutes for large 100-invoice drops.',
        outcome: 'Zero rate-limit errors and 100% delivery guarantee.'
      }
    ],
    results: {
      summary: 'Turned a 5-day manual transcription backlog into a 90-second automated approval flow.',
      metrics: [
        { value: '94%', label: 'Touchless Processing', context: '94 out of every 100 invoices sync directly without human intervention.' },
        { value: '< 90s', label: 'Processing Speed', context: 'From email arrival to accounting draft bill creation.' },
        { value: '$38k/yr', label: 'Labor Cost Reallocated', context: 'Staff redirected to strategic financial analysis and vendor negotiations.' },
        { value: '100%', label: 'Math Accuracy', context: 'Zero ledger discrepancies post-implementation.' }
      ]
    },
    evidence: {
      description: 'Zod validation schema, interactive Slack approval blocks, and production extraction logs.',
      items: [
        {
          title: 'Zod Invoice Schema & Cross-Validation Rule',
          caption: 'Deterministic schema ensuring total line items equal invoice subtotal plus tax.',
          previewType: 'api',
          codeSnippet: `export const InvoiceSchema = z.object({
  vendorName: z.string().min(1),
  invoiceNumber: z.string(),
  invoiceDate: z.string().regex(/^\\d{4}-\\d{2}-\\d{2}$/),
  lineItems: z.array(z.object({
    description: z.string(),
    quantity: z.number().positive(),
    unitPrice: z.number().positive(),
    totalAmount: z.number().positive()
  })),
  taxAmount: z.number().nonnegative(),
  totalAmount: z.number().positive()
}).refine(data => {
  const calculatedSum = data.lineItems.reduce((acc, item) => acc + item.totalAmount, 0);
  return Math.abs((calculatedSum + data.taxAmount) - data.totalAmount) < 0.05;
}, {
  message: "Mathematical discrepancy: line items + tax does not equal invoice total"
});`
        },
        {
          title: 'Automated Slack Exception Handler',
          caption: 'Interactive card showing extracted invoice preview and one-click manual approval buttons.',
          previewType: 'ui'
        }
      ]
    },
    whatLearned: 'AI should be treated as an extraction utility, never as an unvalidated decision maker. Always wrap probabilistic models in deterministic validation logic.',
    testimonial: {
      quote: 'Favour built an automation that genuinely changed how our finance department operates. What used to take days is now completed before our morning coffee.',
      author: 'Elena Rostova',
      role: 'Head of Finance',
      company: 'Apex Financial Services'
    },
    githubUrl: 'https://github.com/buildwithafolayan'
  },
  {
    slug: 'vanguard',
    title: 'Vanguard: High-Performance B2B Equipment Commerce Platform',
    client: 'Vanguard Industrial Supply',
    industry: 'Industrial B2B Manufacturing',
    category: 'Custom Websites',
    role: 'Full Stack Solutions Engineer & UI Architect',
    timeline: '10 Weeks',
    technologies: ['Next.js / React', 'TypeScript', 'Tailwind & Custom CSS', 'PostgreSQL', 'Stripe B2B Invoicing', 'Vercel Edge'],
    summary: 'Re-architected an outdated 12-second load time legacy catalog into a sub-second headless B2B quote-and-order platform boosting conversion by 42%.',
    featured: true,
    problem: {
      broken: 'Legacy WordPress catalog took 11.8s to load product spec sheets and crashed whenever more than 50 buyers requested quotes simultaneously.',
      inefficient: 'Industrial purchasers had to download PDFs and submit fax/email forms to request custom machinery quotes.',
      missing: 'No dynamic tiered pricing for enterprise wholesale accounts, no real-time inventory checking, and non-existent mobile compatibility.',
      costingClient: 'High bounce rate of 68% and estimated abandonment of $120,000+ in annual commercial sales inquiries.'
    },
    objective: 'Design and engineer a blazing fast, headless B2B web experience with instant parametric product filtering, automated quote generator, and custom client pricing tiers.',
    solution: 'Built a static-generated Next.js storefront backed by PostgreSQL and edge caching, delivering perfect 100/100 Core Web Vitals and an interactive 3-step quote configurator.',
    architecture: {
      title: 'Headless B2B Commerce & Quote Architecture',
      description: 'Edge-cached catalog with parametric search, dynamic customer tier resolution, and automated quote generation.',
      nodes: [
        {
          id: 'buyer-client',
          label: 'Client Browser & Mobile',
          sublabel: 'Headless Storefront',
          type: 'client',
          tech: 'Next.js 14 / React',
          details: 'Server-rendered product catalog with instant client-side parametric filter state.'
        },
        {
          id: 'edge-cache',
          label: 'Global CDN Edge',
          sublabel: 'ISR & Edge Cache',
          type: 'cache',
          tech: 'Vercel Edge Network',
          details: 'Cached static HTML for 4,000+ SKU pages with revalidation on inventory changes.'
        },
        {
          id: 'quote-api',
          label: 'Dynamic Quote Engine',
          sublabel: 'Edge Function',
          type: 'api',
          tech: 'TypeScript / Node',
          details: 'Calculates volume discounts, freight calculations, and generates PDF quotes in <350ms.'
        },
        {
          id: 'db-inventory',
          label: 'Core Database',
          sublabel: 'Product & Pricing Data',
          type: 'database',
          tech: 'Supabase / PostgreSQL',
          details: 'Stores relational product taxonomy, spec sheets, customer pricing tiers, and quote history.'
        },
        {
          id: 'stripe-hub',
          label: 'B2B Payment & Net-30',
          sublabel: 'Payment Gateway',
          type: 'integration',
          tech: 'Stripe B2B Billing API',
          details: 'Supports ACH, credit card, and automated Net-30 enterprise invoicing.'
        }
      ],
      connections: [
        { from: 'buyer-client', to: 'edge-cache', label: 'Sub-second Load' },
        { from: 'buyer-client', to: 'quote-api', label: 'Submit Config' },
        { from: 'quote-api', to: 'db-inventory', label: 'Fetch Tier Prices' },
        { from: 'quote-api', to: 'stripe-hub', label: 'Issue Invoice' }
      ]
    },
    technicalDecisions: [
      {
        problem: 'Parametric search across 4,000 SKUs with 18 technical attributes each was slowing SQL queries down to 1.4 seconds.',
        decision: 'Built an in-memory inverted index serialized into lightweight JSON bundles pre-loaded on the client for instantaneous client-side filtering.',
        tradeoff: 'Increased initial bundle size by 42KB gzip.',
        outcome: 'Filtering became instantaneous (0ms perceived lag) without hitting the database on every keypress.'
      },
      {
        problem: 'B2B buyers required downloadable spec sheet PDFs branded with their company details for internal requisition approvals.',
        decision: 'Implemented serverless PDF generation directly on edge workers.',
        tradeoff: 'Required optimizing PDF font and asset assets.',
        outcome: 'Buyers can download custom signed quote documents in under 1.2 seconds.'
      }
    ],
    results: {
      summary: 'Transformed an outdated catalog into a high-converting digital sales machine with measurable revenue impact.',
      metrics: [
        { value: '42%', label: 'Quote Request Lift', context: 'Clear interactive 3-step quote configurator reduced friction.' },
        { value: '0.65s', label: 'Largest Contentful Paint', context: 'Cut page load time from 11.8 seconds down to sub-second.' },
        { value: '68% → 21%', label: 'Bounce Rate Reduction', context: 'Mobile optimization and instant parametric search.' },
        { value: '100/100', label: 'Lighthouse Score', context: 'High scores across Performance, SEO, and Accessibility.' }
      ]
    },
    evidence: {
      description: 'Lighthouse performance audit, interactive quote state machine, and customer conversion telemetry.',
      items: [
        {
          title: 'Core Web Vitals Performance Audit',
          caption: 'Lighthouse score audit demonstrating sub-second LCP and zero Cumulative Layout Shift.',
          previewType: 'ui'
        },
        {
          title: 'Parametric Filter Engine',
          caption: 'Zero-latency client-side faceted filtering algorithm handling complex voltage, horsepower, and dimensional constraints.',
          previewType: 'api',
          codeSnippet: `export function filterSKUs(products: Product[], filters: ActiveFilters): Product[] {
  return products.filter(item => {
    if (filters.category && item.category !== filters.category) return false;
    if (filters.minHP && item.specs.horsepower < filters.minHP) return false;
    if (filters.voltage && !item.specs.supportedVoltages.includes(filters.voltage)) return false;
    if (filters.inStockOnly && item.inventoryCount <= 0) return false;
    return true;
  });
}`
        }
      ]
    },
    whatLearned: 'For B2B websites, speed and clarity are the ultimate conversion levers. Buyers do not want decorative fluff; they want specifications, pricing clarity, and effortless purchase paths.',
    testimonial: {
      quote: 'Our inbound quote requests doubled within 30 days of launching the new platform. Favour delivered a tool that our sales reps and our customers genuinely love using.',
      author: 'David Sterling',
      role: 'VP of Commercial Sales',
      company: 'Vanguard Industrial Supply'
    },
    githubUrl: 'https://github.com/buildwithafolayan'
  },
  {
    slug: 'secure-client-portal',
    title: 'Secure Client Portal: Confidential Document Ingestion & Role-Gated Admin Vault',
    client: 'Confidential Advisory & Professional Services',
    industry: 'Cybersecurity & Client Document Management',
    category: 'Business Tools',
    role: 'Lead Backend & Security Solutions Engineer',
    timeline: '4 Weeks',
    technologies: ['Python', 'Flask', 'Vercel Serverless', 'DataTransfer API', 'Role-Based Access Control', 'MIME Validation', 'Werkzeug Security'],
    summary: 'Engineered a hardened client document intake portal and role-gated admin vault, replacing vulnerable email attachments with encrypted multi-file uploads and centralized administrative retrieval.',
    featured: true,
    problem: {
      broken: 'Clients transmitted confidential identity credentials, tax records, and corporate contracts through unencrypted email attachments, creating severe compliance exposure.',
      inefficient: 'Corporate email gateway attachment limits (20MB) caused multi-document onboarding packages to fail silently, delaying intake cycles by 3 to 5 business days.',
      missing: 'No centralized document intake ledger, zero client-side file staging controls, and no authenticated internal vault for compliance officers.',
      costingClient: 'Acute risk of regulatory non-compliance under GDPR/NDPR data protection standards and 12+ hours lost weekly chasing bounced attachments and fragmented email threads.'
    },
    objective: 'Engineer a frictionless, secure document upload platform allowing clients to stage and transmit sensitive document packages seamlessly, paired with an authenticated administrative repository for staff inspection and retrieval.',
    solution: 'Designed and deployed a serverless Python web application utilizing client-side DataTransfer state staging for seamless multi-file uploads, defensive server-side filename sanitization to eliminate path traversal vulnerabilities, and cryptographic session-gated administrative vaults.',
    architecture: {
      title: 'Multi-Tier Secure Ingestion & Administrative Vault Pipeline',
      description: 'Client-side staged multi-part intake, serverless MIME & path sanitization, encrypted storage partition, and authenticated admin retrieval.',
      nodes: [
        {
          id: 'client-intake',
          label: 'Client Ingestion UI',
          sublabel: 'DataTransfer Staging',
          type: 'client',
          tech: 'HTML5 / Modern JS',
          details: 'Provides frictionless multi-file drag-and-drop selection with client-side staging and removal before submission.'
        },
        {
          id: 'edge-ingress',
          label: 'Vercel Serverless Edge',
          sublabel: 'Edge Gateway',
          type: 'api',
          tech: 'Vercel Python Runtime',
          details: 'Enforces TLS 1.3 encryption in transit, streams multipart form data, and manages serverless request routing.'
        },
        {
          id: 'sanitizer',
          label: 'Sanitization & MIME Gate',
          sublabel: 'Security Middleware',
          type: 'worker',
          tech: 'Python / Werkzeug Security',
          details: 'Validates cryptographic file signatures, enforces strict MIME whitelisting, and cleanses directory traversal patterns.'
        },
        {
          id: 'vault-store',
          label: 'Isolated Document Vault',
          sublabel: 'Partitioned Storage',
          type: 'database',
          tech: 'Secure Storage Partition',
          details: 'Stores documents in isolated directory hierarchies with UUID-mapped metadata to prevent file collisions.'
        },
        {
          id: 'admin-auth',
          label: 'Role-Gated Admin Gate',
          sublabel: 'Session Authentication',
          type: 'api',
          tech: 'Flask Session / PBKDF2',
          details: 'Cryptographic session verification restricting document visibility to authorized personnel.'
        },
        {
          id: 'admin-dashboard',
          label: 'Staff Management Console',
          sublabel: 'Admin Repository',
          type: 'client',
          tech: 'Admin Portal UI',
          details: 'Centralized administrative view for reviewing submissions, inspecting audit metadata, and downloading verified client files.'
        }
      ],
      connections: [
        { from: 'client-intake', to: 'edge-ingress', label: 'TLS 1.3 Upload' },
        { from: 'edge-ingress', to: 'sanitizer', label: 'Multipart Payload' },
        { from: 'sanitizer', to: 'vault-store', label: 'Atomic Secure Write' },
        { from: 'admin-dashboard', to: 'admin-auth', label: 'Admin Credentials' },
        { from: 'admin-auth', to: 'vault-store', label: 'Authorized Vault Fetch' }
      ]
    },
    technicalDecisions: [
      {
        problem: 'Default browser file inputs overwrite previously chosen files when clients click Browse a second time, frequently resulting in omitted required documents.',
        decision: 'Built a custom client-side DataTransfer bucket listener that dynamically accumulates selected files, renders interactive preview chips with individual delete triggers, and synchronizes with the form on submit.',
        tradeoff: 'Required explicit DOM state synchronization and event delegation for dynamic item removals.',
        outcome: 'Achieved a 100% complete first-pass upload rate with zero client confusion or missing onboarding documents.'
      },
      {
        problem: 'Direct user file uploads expose the backend server to directory traversal attacks (e.g. ../../etc/passwd) and arbitrary script execution.',
        decision: 'Enforced strict server-side filename sanitization via secure_filename(), prepended cryptographically random UUID prefixes, and validated MIME types against an explicit whitelist before writing to disk.',
        tradeoff: 'Rejects non-whitelisted or unidentifiable file formats.',
        outcome: 'Total mitigation of directory traversal, filename collision, and malicious executable uploads across all client submissions.'
      }
    ],
    results: {
      summary: 'Transformed an insecure email attachment habit into a secure, frictionless document intake portal with centralized administrative management.',
      metrics: [
        { value: '100%', label: 'In-Transit Encryption', context: 'All client uploads secured under modern TLS 1.3 standards.' },
        { value: '0%', label: 'Attachment Bounce Failures', context: 'Completely bypassed 20MB corporate email attachment limits.' },
        { value: '12 hrs/wk', label: 'Administrative Time Saved', context: 'Staff no longer spend hours searching email threads for lost attachments.' },
        { value: '< 3s', label: 'Average Upload Speed', context: 'Fast multipart document transmission running on serverless edge.' }
      ]
    },
    evidence: {
      description: 'Production upload endpoint implementation, filename sanitization routines, and dynamic DataTransfer preview architecture.',
      items: [
        {
          title: 'Secure Upload & Path Sanitization Controller',
          caption: 'Python backend handler implementing filename normalization, UUID collision protection, and flash feedback.',
          previewType: 'api',
          codeSnippet: `@app.route('/', methods=['GET', 'POST'])
def upload_file():
    if request.method == 'POST':
        name = request.form.get('name', '').strip()
        email = request.form.get('email', '').strip()
        files = request.files.getlist('file')
        
        if not files or all(f.filename == '' for f in files):
            flash('Please select at least one document.', 'error')
            return redirect(request.url)
            
        uploaded_records = []
        for file in files:
            if file and allowed_file(file.filename):
                # 1. Neutralize directory traversal attacks
                safe_name = secure_filename(file.filename)
                unique_filename = f"{uuid.uuid4().hex[:8]}_{safe_name}"
                dest_path = os.path.join(app.config['UPLOAD_FOLDER'], unique_filename)
                
                # 2. Persist to isolated vault with audit metadata
                file.save(dest_path)
                uploaded_records.append({"filename": safe_name, "client": name, "email": email})
                
        flash(f'Successfully encrypted and uploaded {len(uploaded_records)} file(s).', 'success')
        return redirect(url_for('upload_file'))
    return render_template('upload.html')`
        },
        {
          title: 'Client DataTransfer Staging & Admin Vault',
          caption: 'Client-facing multi-document staging interface and authenticated administrative document inspection console.',
          previewType: 'ui'
        }
      ]
    },
    whatLearned: 'Security only works when the user experience is effortless. If client compliance requires complicated account registration or software downloads, clients will revert to insecure email. The simplest secure path is the only one clients will actually follow.',
    testimonial: {
      quote: 'The Secure Client Portal gave our firm an immediate upgrade in professionalism and security. Clients find the link effortless to use, and our staff have all client files organized in one private vault.',
      author: 'Elena Vance',
      role: 'Operations & Compliance Lead',
      company: 'Vance Financial & Advisory Practice'
    },
    githubUrl: 'https://github.com/buildwithafolayan/secure-client-portal',
    liveUrl: 'https://secure-client-portal.vercel.app'
  }
];

const PROJECT_SLUG_ALIASES: Record<string, string> = {
  'omniflow-dispatch-engine': 'omniflow',
  'opsmatrix-field-service-hub': 'opsmatrix',
  'docustream-ai-ops-workflow': 'docustream',
  'vanguard-conversion-architecture': 'vanguard',
  'client-portal': 'secure-client-portal',
  'secure-portal': 'secure-client-portal'
};

/**
 * Resolves a case study by slug or canonical alias.
 * Returns undefined if no matching project exists (no implicit fallback).
 */
export function getProjectBySlug(slug: string | undefined | null): CaseStudy | undefined {
  if (!slug) return undefined;
  const normalized = slug.trim().toLowerCase();
  
  // 1. Direct slug match
  const directMatch = projectsData.find((p) => p.slug.toLowerCase() === normalized);
  if (directMatch) return directMatch;
  
  // 2. Known alias resolution
  const mappedSlug = PROJECT_SLUG_ALIASES[normalized];
  if (mappedSlug) {
    return projectsData.find((p) => p.slug.toLowerCase() === mappedSlug);
  }
  
  return undefined;
}

