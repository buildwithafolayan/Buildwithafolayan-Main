import { ContactSubmissionSchema, processContactSubmission } from '../server/contactHandler';
import { generateBreadcrumbSchema, generateArticleSchema } from '../utils/seo';
import { getProjectBySlug } from '../data/projects';
import { getInsightBySlug } from '../data/insights';
import { getServiceById } from '../data/services';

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
    date: '2026-08-25'
  });
  if (articleSchema['@type'] === 'Article' && articleSchema.headline === 'Test Article') {
    logPass('SEO: Article JSON-LD generator verified');
  } else {
    logFail('SEO: Article schema generated invalid format', '');
  }

  // --------------------------------------------------------------------------
  // Test 7: Case Study Slug Resolution & Soft-404 Rejection
  // --------------------------------------------------------------------------
  const chatGd = getProjectBySlug('chat-gd');
  const omniflowDirect = getProjectBySlug('omniflow');
  const omniflowAlias = getProjectBySlug('omniflow-dispatch-engine');
  const docustreamDirect = getProjectBySlug('docustream');
  const docustreamAlias = getProjectBySlug('docustream-ai-ops-workflow');
  const invalidProject = getProjectBySlug('nonexistent-project-slug');

  if (
    chatGd?.slug === 'chat-gd' &&
    omniflowDirect?.slug === 'omniflow' &&
    omniflowAlias?.slug === 'omniflow' &&
    docustreamDirect?.slug === 'docustream' &&
    docustreamAlias?.slug === 'docustream' &&
    invalidProject === undefined
  ) {
    logPass('Routing/Soft-404: Case study lookup correctly resolves valid slugs/aliases and rejects invalid slugs as undefined (no soft fallback)');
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
  const invalidArticle = getInsightBySlug('nonexistent-article-slug');

  if (validArticle?.slug === 'multi-tenant-realtime-ai-architecture' && invalidArticle === undefined) {
    logPass('Routing/Soft-404: Insight article lookup resolves valid slugs and rejects invalid slugs as undefined (no soft fallback)');
  } else {
    logFail(
      'Routing/Soft-404: Insight lookup failed',
      `invalidArticle resolved to: ${JSON.stringify(invalidArticle?.slug)}`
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

  return { passed: allPassed, results };
}

