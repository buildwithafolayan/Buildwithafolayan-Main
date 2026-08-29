import { AuthorProfile, InsightAuthor } from '../types';

export const primaryAuthor: AuthorProfile = {
  name: 'Favour Afolayan',
  role: 'Technical Solutions Engineer & Systems Architect',
  headline: 'Technical Solutions Engineer & Founder • BuildWithAfolayan',
  bio: 'Favour Afolayan builds high-throughput distributed systems, AI automation engines, and business-critical software architectures.',
  initials: 'FA',
  canonicalPath: '/about',
  url: 'https://buildwithafolayan.com',
  sameAs: {
    linkedin: 'https://linkedin.com/in/favour-ayo-oluwa',
    github: 'https://github.com/buildwithafolayan'
  },
  verifiedStatementDefault: 'Researched, designed, and authored by Favour Afolayan based on production systems architecture and client engineering implementations.'
};

/**
 * Returns the standardized author object for an insight article,
 * with an optional article-specific verified ownership statement.
 */
export function getInsightAuthor(verifiedOwnershipStatement?: string) {
  return {
    name: primaryAuthor.name,
    role: primaryAuthor.headline,
    bio: primaryAuthor.bio,
    verifiedOwnershipStatement: verifiedOwnershipStatement || primaryAuthor.verifiedStatementDefault
  };
}
