import { ContactSubmissionSchema, processContactSubmission } from '../server/contactHandler';
import { generateBreadcrumbSchema, generateArticleSchema } from '../utils/seo';

// Automated verification suite for P0 Trust Infrastructure & P1 SEO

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

  return { passed: allPassed, results };
}
