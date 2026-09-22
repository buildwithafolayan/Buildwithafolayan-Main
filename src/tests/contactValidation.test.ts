import { ContactSubmissionSchema, processContactSubmission } from '../server/contactHandler';
import { generateBreadcrumbSchema, generateArticleSchema } from '../utils/seo';
import { getProjectBySlug } from '../data/projects';
import { insightsData, getInsightBySlug, getRelatedInsights } from '../data/insights';
import { getServiceById } from '../data/services';
import { primaryAuthor } from '../data/author';

// Automated verification suite for P0 Trust Infrastructure, P1 SEO, and Routing / Soft-404 Rejection

export async function runSelfVerification(): Promise<{ passed: boolean; results: string[] }> {
  const results: string[] = [];
  let allPassed = true;

  const logPass = (name: string) => results.push(`[PASS] ${name}`);
  const logFail = (name: string, reason: string) => {
    allPassed = false;
    results.push(`[FAIL] ${name}: ${reason}`);
  };

  // --------------------------------------------------------------------------
  // Test 1: Valid Contact Form Submission
  // --------------------------------------------------------------------------
  const validPayload = {
    name: 'Sarah Jenkins',
    email: 'sarah.jenkins@logistics-corp.com',
    company: 'Logistics Corp',
    projectType: 'Backend Systems',
    message: 'We need an idempotent webhook ingestion pipeline handling 20,000 carrier events daily.',
    consentAgreed: true,
    budget: '$15k - $30k',
    timeline: '4-8 weeks'
  };

  const validParsed = ContactSubmissionSchema.safeParse(validPayload);
  if (validParsed.success) {
    logPass('Validation: Valid payload accepted');
  } else {
    logFail('Validation: Valid payload rejected', JSON.stringify(validParsed.error));
  }

  // --------------------------------------------------------------------------
  // Test 2: Missing Required Field (Name)
  // --------------------------------------------------------------------------
  const missingName = { ...validPayload, name: '' };
  const missingNameParsed = ContactSubmissionSchema.safeParse(missingName);
  if (!missingNameParsed.success) {
    logPass('Validation: Empty name correctly rejected');
  } else {
    logFail('Validation: Empty name was incorrectly allowed', '');
  }

  // --------------------------------------------------------------------------
  // Test 3: Malformed Email
  // --------------------------------------------------------------------------
  const invalidEmail = { ...validPayload, email: 'not-an-email-address' };
  const invalidEmailParsed = ContactSubmissionSchema.safeParse(invalidEmail);
  if (!invalidEmailParsed.success) {
    logPass('Validation: Malformed email correctly rejected');
  } else {
    logFail('Validation: Malformed email was incorrectly allowed', '');
  }

  // --------------------------------------------------------------------------
  // Test 4: Honeypot Anti-Spam Detection
  // --------------------------------------------------------------------------
  const botPayload = { ...validPayload, honeypot: 'http://spam-link.com' };
  const botResult = await processContactSubmission(botPayload, '192.168.1.100');
  if (!botResult.success && botResult.errorType === 'spam') {
    logPass('Spam Protection: Honeypot bot submission trapped');
  } else {
    logFail('Spam Protection: Honeypot failed to block bot', JSON.stringify(botResult));
  }

  // --------------------------------------------------------------------------
  // Test 5: Idempotency Prevention
  // --------------------------------------------------------------------------
  const idempotencyKey = `idem_test_${Date.now()}`;
  const firstSubmission = await processContactSubmission(
    { ...validPayload, idempotencyKey },
    '192.168.1.101'
  );
  const secondSubmission = await processContactSubmission(
    { ...validPayload, idempotencyKey },
    '192.168.1.101'
  );

  if (firstSubmission.success && secondSubmission.success && firstSubmission.leadId === secondSubmission.leadId) {
    logPass('Idempotency: Duplicate submission returned existing lead ID');
  } else {
    logFail('Idempotency: Duplicate submission failed idempotency check', '');
  }

  // --------------------------------------------------------------------------
  // Test 6: SEO Structured Data Generators
  // --------------------------------------------------------------------------
  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Work', path: '/work' }
  ]);
  if (breadcrumb['@type'] === 'BreadcrumbList' && breadcrumb.itemListElement.length === 2) {
    logPass('SEO: BreadcrumbList JSON-LD generator verified');
  } else {
    logFail('SEO: BreadcrumbList schema generated invalid format', '');
  }

  const articleSchema = generateArticleSchema({
    title: 'Test Article',
    description: 'Test Description',
    slug: 'test-article',
    date: '2026-08-25',
    dateModified: '2026-08-28',
    primaryTopic: 'Database Architecture',
    keywords: ['PostgreSQL', 'Concurreny']
  });
  if (
    (articleSchema['@type'] === 'TechArticle' || articleSchema['@type'] === 'Article') &&
    articleSchema.headline === 'Test Article' &&
    articleSchema.dateModified === '2026-08-28' &&
    (articleSchema.about as any)?.name === 'Database Architecture'
  ) {
    logPass('SEO: TechArticle JSON-LD generator verified with dateModified and primaryTopic');
  } else {
    logFail('SEO: Article schema generated invalid format', JSON.stringify(articleSchema));
  }

  // --------------------------------------------------------------------------
  // Test 7: Case Study Slug Resolution & Soft-404 Rejection
  // --------------------------------------------------------------------------
  const chatGd = getProjectBySlug('chat-gd');
  const omniflowDirect = getProjectBySlug('omniflow');
  const omniflowAlias = getProjectBySlug('omniflow-dispatch-engine');
  const docustreamDirect = getProjectBySlug('docustream');
  const docustreamAlias = getProjectBySlug('docustream-ai-ops-workflow');
  const portalDirect = getProjectBySlug('secure-client-portal');
  const portalAlias = getProjectBySlug('client-portal');
  const invalidProject = getProjectBySlug('nonexistent-project-slug');

  if (
    chatGd?.slug === 'chat-gd' &&
    omniflowDirect?.slug === 'omniflow' &&
    omniflowAlias?.slug === 'omniflow' &&
    docustreamDirect?.slug === 'docustream' &&
    docustreamAlias?.slug === 'docustream' &&
    portalDirect?.slug === 'secure-client-portal' &&
    portalAlias?.slug === 'secure-client-portal' &&
    invalidProject === undefined
  ) {
    logPass('Routing/Soft-404: Case study lookup correctly resolves valid slugs/aliases (including secure-client-portal) and rejects invalid slugs as undefined (no soft fallback)');
  } else {
    logFail(
      'Routing/Soft-404: Case study lookup failed',
      `invalidProject resolved to: ${JSON.stringify(invalidProject?.slug)}`
    );
  }

  // --------------------------------------------------------------------------
  // Test 8: Insight Article Slug Resolution & Soft-404 Rejection
  // --------------------------------------------------------------------------
  const validArticle = getInsightBySlug('multi-tenant-realtime-ai-architecture');
  const migrationDirect = getInsightBySlug('monolith-to-edge-migration-strategies');
  const migrationAlias = getInsightBySlug('monolith-to-edge-migration');
  const invalidArticle = getInsightBySlug('nonexistent-article-slug');
  const relatedList = getRelatedInsights(['multi-tenant-realtime-ai-architecture', 'idempotent-webhook-design', 'nonexistent-slug']);

  if (
    validArticle?.slug === 'multi-tenant-realtime-ai-architecture' &&
    migrationDirect?.slug === 'monolith-to-edge-migration-strategies' &&
    migrationAlias?.slug === 'monolith-to-edge-migration-strategies' &&
    invalidArticle === undefined &&
    relatedList.length === 2 &&
    relatedList[0].slug === 'multi-tenant-realtime-ai-architecture' &&
    relatedList[1].slug === 'idempotent-webhook-design'
  ) {
    logPass('Routing/Soft-404: Insight article lookup resolves valid slugs/aliases, filters non-matching related slugs, and rejects invalid slugs as undefined (no soft fallback)');
  } else {
    logFail(
      'Routing/Soft-404: Insight lookup failed',
      `invalidArticle resolved to: ${JSON.stringify(invalidArticle?.slug)}, migrationAlias resolved to: ${JSON.stringify(migrationAlias?.slug)}`
    );
  }

  // --------------------------------------------------------------------------
  // Test 9: Service Capability Resolution & Soft-404 Rejection
  // --------------------------------------------------------------------------
  const customWebsites = getServiceById('custom-websites');
  const automationsAlias = getServiceById('automations');
  const workflowAutomation = getServiceById('workflow-automation');
  const invalidService = getServiceById('nonexistent-service-id');

  if (
    customWebsites?.id === 'custom-websites' &&
    automationsAlias?.id === 'workflow-automation' &&
    workflowAutomation?.id === 'workflow-automation' &&
    invalidService === undefined
  ) {
    logPass('Routing/Soft-404: Service lookup resolves valid IDs/aliases and rejects invalid IDs as undefined (no soft fallback)');
  } else {
    logFail(
      'Routing/Soft-404: Service lookup failed',
      `invalidService resolved to: ${JSON.stringify(invalidService?.id)}`
    );
  }

  // --------------------------------------------------------------------------
  // Test 10: Insight Article Data Model Integrity
  // --------------------------------------------------------------------------
  const allArticlesValid = insightsData.every(
    (a) =>
      Boolean(a.slug) &&
      Boolean(a.title) &&
      Boolean(a.date) &&
      Boolean(a.readTime) &&
      Boolean(a.summary) &&
      Boolean(a.content?.intro) &&
      Array.isArray(a.content?.sections) &&
      a.content.sections.length > 0 &&
      Boolean(a.content?.conclusion)
  );

  if (allArticlesValid && insightsData.length >= 7) {
    logPass(`Insights Model: All ${insightsData.length} articles pass structure validation`);
  } else {
    logFail('Insights Model: Structure validation failed on active articles', `Total: ${insightsData.length}`);
  }

  // --------------------------------------------------------------------------
  // Test 11: Shared Author Identity & E-E-A-T Layer Verification
  // --------------------------------------------------------------------------
  const allArticlesHaveAuthor = insightsData.every(
    (a) =>
      a.author?.name === primaryAuthor.name &&
      Boolean(a.author?.role) &&
      Boolean(a.author?.bio) &&
      Boolean(a.author?.verifiedOwnershipStatement)
  );

  const authorHasValidProfiles =
    Boolean(primaryAuthor.canonicalPath) &&
    primaryAuthor.canonicalPath.startsWith('/') &&
    primaryAuthor.sameAs.linkedin.startsWith('https://linkedin.com/') &&
    primaryAuthor.sameAs.github.startsWith('https://github.com/');

  if (allArticlesHaveAuthor && authorHasValidProfiles) {
    logPass(`Author E-E-A-T: All ${insightsData.length} articles use consistent author identity (${primaryAuthor.name}) with verified external links`);
  } else {
    logFail(
      'Author E-E-A-T: Verification failed',
      `allArticlesHaveAuthor: ${allArticlesHaveAuthor}, authorHasValidProfiles: ${authorHasValidProfiles}`
    );
  }

  // --------------------------------------------------------------------------
  // Test 12: Cloudflare Worker SPA Subpath Fetch Handler
  // --------------------------------------------------------------------------
  const mockAssets = {
    fetch: async (req: Request) => {
      const url = new URL(req.url);
      if (url.pathname === '/index.html' || url.pathname === '/') {
        return new Response('<!DOCTYPE html><html><head><title>BuildWithAfolayan</title></head><body><div id="root"></div></body></html>', {
          status: 200,
          headers: { 'Content-Type': 'text/html' }
        });
      }
      if (url.pathname.startsWith('/assets/')) {
        return new Response('console.log("asset");', { status: 200, headers: { 'Content-Type': 'application/javascript' } });
      }
      return new Response('Not Found', { status: 404 });
    }
  };

  const { default: worker } = await import('../worker');
  const env = { ASSETS: mockAssets };

  const rootRes = await worker.fetch(new Request('https://buildwithafolayan.com/'), env as any);
  const subpathRes = await worker.fetch(new Request('https://buildwithafolayan.com/insights/business-automation-audit'), env as any);
  const invalidRes = await worker.fetch(new Request('https://buildwithafolayan.com/insights/nonexistent-slug-test'), env as any);

  const rootText = await rootRes.text();
  const subpathText = await subpathRes.text();
  const invalidText = await invalidRes.text();

  if (
    rootRes.status === 200 && rootText.includes('BuildWithAfolayan') &&
    subpathRes.status === 200 && subpathText.includes('BuildWithAfolayan') &&
    invalidRes.status === 200 && invalidText.includes('BuildWithAfolayan')
  ) {
    logPass('Worker/SPA: Cloudflare Worker fetch handler gracefully resolves root, valid subpaths, and invalid subpaths via SPA fallback');
  } else {
    logFail(
      'Worker/SPA: Fetch handler failed SPA fallback',
      `root: ${rootRes.status}, subpath: ${subpathRes.status}, invalid: ${invalidRes.status}`
    );
  }

  // --------------------------------------------------------------------------
  // Test 13: Production Sitemap XML Integrity & 12 New Insights Verification
  // --------------------------------------------------------------------------
  const fs = await import('fs');
  const path = await import('path');
  const sitemapPath = path.resolve(process.cwd(), 'public/sitemap.xml');
  const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');

  const sitemapUrls: string[] = [];
  const locRegex = /<loc>([^<]+)<\/loc>/g;
  let locMatch;
  while ((locMatch = locRegex.exec(sitemapXml)) !== null) {
    sitemapUrls.push(locMatch[1]);
  }

  const sitemapSet = new Set(sitemapUrls);
  const hasDuplicates = sitemapUrls.length !== sitemapSet.size;

  const expected12NewSlugs = [
    'business-automation-audit',
    'replace-spreadsheet-driven-operations',
    'lead-follow-up-state-machine',
    'lead-routing-design',
    'ai-document-automation-human-review',
    'ai-automation-production-readiness',
    'api-integration-failure-modes',
    'webhook-replay-protection',
    'spreadsheet-to-internal-application',
    'offline-first-field-software',
    'b2b-website-performance-metrics',
    'b2b-quote-workflow'
  ];

  const all12InSitemap = expected12NewSlugs.every((slug) =>
    sitemapSet.has(`https://buildwithafolayan.com/insights/${slug}`)
  );

  const all19InSitemap = insightsData.every((a) =>
    sitemapSet.has(`https://buildwithafolayan.com/insights/${a.slug}`)
  );

  if (sitemapUrls.length >= 31 && !hasDuplicates && all12InSitemap && all19InSitemap) {
    logPass(`Sitemap XML: Verified ${sitemapUrls.length} total URLs without duplicates; all 19 insights (including 12 new) present`);
  } else {
    logFail(
      'Sitemap XML: Validation failed',
      `total: ${sitemapUrls.length}, hasDuplicates: ${hasDuplicates}, all12: ${all12InSitemap}, all19: ${all19InSitemap}`
    );
  }

  return { passed: allPassed, results };
}

