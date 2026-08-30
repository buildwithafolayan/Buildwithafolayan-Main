import https from 'https';

const urls = [
  'https://buildwithafolayan.com/insights/business-automation-audit',
  'https://buildwithafolayan.com/insights/ai-document-automation-human-review',
  'https://buildwithafolayan.com/insights/webhook-replay-protection',
  'https://buildwithafolayan.com/insights/b2b-quote-workflow',
  'https://buildwithafolayan.com/insights/offline-first-field-software',
  'https://buildwithafolayan.com/sitemap.xml',
  'https://buildwithafolayan.com/insights',
  'https://buildwithafolayan.com/insights/nonexistent-anchor-test'
];

interface FetchResult {
  url: string;
  statusCode: number;
  headers: Record<string, string | string[] | undefined>;
  body: string;
}

function fetchUrl(targetUrl: string): Promise<FetchResult> {
  return new Promise((resolve, reject) => {
    https.get(targetUrl, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' } }, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        resolve({
          url: targetUrl,
          statusCode: res.statusCode || 0,
          headers: res.headers,
          body: data
        });
      });
    }).on('error', err => reject(err));
  });
}

async function run() {
  console.log('--- STARTING LIVE PRODUCTION VERIFICATION ---\n');
  
  for (const url of urls) {
    try {
      const res = await fetchUrl(url);
      console.log(`=== URL: ${url} ===`);
      console.log(`Status: HTTP ${res.statusCode}`);
      console.log(`Content-Type: ${res.headers['content-type']}`);
      console.log(`Body Length: ${res.body.length} bytes`);
      
      if (url.endsWith('.xml')) {
        const urlMatches = res.body.match(/<loc>(.*?)<\/loc>/g) || [];
        console.log(`Total <loc> URLs in Sitemap: ${urlMatches.length}`);
        const insightMatches = urlMatches.filter(u => u.includes('/insights/'));
        console.log(`Total /insights/ URLs in Sitemap: ${insightMatches.length}`);
        
        // Check for 5 anchors
        const anchors = [
          'business-automation-audit',
          'ai-document-automation-human-review',
          'webhook-replay-protection',
          'b2b-quote-workflow',
          'offline-first-field-software'
        ];
        const missingAnchors = anchors.filter(a => !res.body.includes(a));
        console.log(`Missing Anchor URLs in Sitemap: ${missingAnchors.length ? missingAnchors.join(', ') : 'NONE (All 5 present)'}`);
      } else {
        // Extract meta title & tags
        const titleMatch = res.body.match(/<title>(.*?)<\/title>/i);
        console.log(`HTML <title>: ${titleMatch ? titleMatch[1] : 'Not Found'}`);
        
        const descMatch = res.body.match(/<meta\s+name=["']description["']\s+content=["'](.*?)["']/i) || res.body.match(/<meta\s+content=["'](.*?)["']\s+name=["']description["']/i);
        console.log(`Meta description: ${descMatch ? descMatch[1] : 'Not Found'}`);
        
        const canonicalMatch = res.body.match(/<link\s+rel=["']canonical["']\s+href=["'](.*?)["']/i);
        console.log(`Canonical link: ${canonicalMatch ? canonicalMatch[1] : 'Not Found'}`);
        
        const scriptTags = res.body.match(/<script[^>]+src=["'](.*?)["']/gi) || [];
        console.log(`Script bundles: ${scriptTags.join(', ')}`);
      }
      console.log('\n');
    } catch (err: any) {
      console.error(`Error fetching ${url}:`, err.message);
    }
  }
}

run();
