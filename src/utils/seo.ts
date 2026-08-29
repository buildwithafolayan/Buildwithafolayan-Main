import { primaryAuthor } from '../data/author';

const SITE_URL = 'https://buildwithafolayan.com';
const DEFAULT_OG_IMAGE = 'https://buildwithafolayan.com/og-image.png';

export interface SEOOptions {
  title: string;
  description: string;
  canonicalPath?: string;
  ogImage?: string;
  type?: 'website' | 'article' | 'profile';
  publishedTime?: string;
  modifiedTime?: string;
  structuredData?: object | object[];
  noindex?: boolean;
}

export function updatePageSEO(
  titleOrOptions: string | SEOOptions,
  descriptionParam?: string,
  canonicalPathParam?: string
) {
  if (typeof document === 'undefined') return;

  let options: SEOOptions;
  if (typeof titleOrOptions === 'string') {
    options = {
      title: titleOrOptions,
      description: descriptionParam || '',
      canonicalPath: canonicalPathParam || '/'
    };
  } else {
    options = titleOrOptions;
  }

  const fullTitle = options.title.includes('BuildWithAfolayan') || options.title.includes('Favour Afolayan')
    ? options.title
    : `${options.title} | BuildWithAfolayan`;

  const canonicalUrl = `${SITE_URL}${options.canonicalPath || '/'}`;
  const ogImageUrl = options.ogImage || DEFAULT_OG_IMAGE;

  // 1. Document Title
  document.title = fullTitle;

  // Helper to set or create meta tag
  const setMeta = (selector: string, attr: string, value: string) => {
    let el = document.querySelector(selector);
    if (!el) {
      el = document.createElement('meta');
      const isProperty = selector.startsWith('meta[property=');
      const attrName = isProperty ? 'property' : 'name';
      const attrVal = selector.match(/"([^"]+)"/)?.[1] || '';
      el.setAttribute(attrName, attrVal);
      document.head.appendChild(el);
    }
    el.setAttribute(attr, value);
  };

  // 2. Primary Meta Tags
  setMeta('meta[name="description"]', 'content', options.description);
  setMeta('meta[name="title"]', 'content', fullTitle);

  // 3. Robots Meta Tag (Enforce noindex on 404s and soft-404 fallbacks)
  if (options.noindex) {
    setMeta('meta[name="robots"]', 'content', 'noindex, nofollow');
  } else {
    setMeta('meta[name="robots"]', 'content', 'index, follow');
  }

  // 4. Canonical Link
  let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.setAttribute('href', canonicalUrl);

  // 5. OpenGraph Tags
  setMeta('meta[property="og:title"]', 'content', fullTitle);
  setMeta('meta[property="og:description"]', 'content', options.description);
  setMeta('meta[property="og:url"]', 'content', canonicalUrl);
  setMeta('meta[property="og:image"]', 'content', ogImageUrl);
  setMeta('meta[property="og:type"]', 'content', options.type || 'website');

  if (options.publishedTime) {
    setMeta('meta[property="article:published_time"]', 'content', options.publishedTime);
  }
  if (options.modifiedTime) {
    setMeta('meta[property="article:modified_time"]', 'content', options.modifiedTime);
  }

  // 6. Twitter / X Meta
  setMeta('meta[property="twitter:title"]', 'content', fullTitle);
  setMeta('meta[property="twitter:description"]', 'content', options.description);
  setMeta('meta[property="twitter:url"]', 'content', canonicalUrl);
  setMeta('meta[property="twitter:image"]', 'content', ogImageUrl);

  // 7. Dynamic JSON-LD Structured Data
  if (options.structuredData) {
    let scriptEl = document.querySelector('script[data-dynamic-ld]') as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.setAttribute('type', 'application/ld+json');
      scriptEl.setAttribute('data-dynamic-ld', 'true');
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(options.structuredData);
  } else {
    // Remove dynamic structured data script if not provided on this route
    const existingScript = document.querySelector('script[data-dynamic-ld]');
    if (existingScript) {
      existingScript.remove();
    }
  }

  // Smooth scroll to top on route change
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Helpers for Generating Structured Data
export function generateBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`
    }))
  };
}

export function generateArticleSchema(article: {
  title: string;
  description: string;
  slug: string;
  date: string;
  dateModified?: string;
  author?: string;
  primaryTopic?: string;
  keywords?: string[];
}) {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: article.title,
    description: article.description,
    author: {
      '@type': 'Person',
      name: article.author || primaryAuthor.name,
      url: primaryAuthor.url,
      sameAs: [
        primaryAuthor.sameAs.linkedin,
        primaryAuthor.sameAs.github
      ]
    },
    publisher: {
      '@type': 'Organization',
      name: 'BuildWithAfolayan',
      url: SITE_URL
    },
    datePublished: article.date,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/insights/${article.slug}`
    }
  };

  if (article.dateModified) {
    schema.dateModified = article.dateModified;
  }
  if (article.keywords && article.keywords.length > 0) {
    schema.keywords = article.keywords.join(', ');
  }
  if (article.primaryTopic) {
    schema.about = {
      '@type': 'Thing',
      name: article.primaryTopic
    };
  }

  return schema;
}
