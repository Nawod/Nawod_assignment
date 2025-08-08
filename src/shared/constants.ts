/**
 * Shared constants for the GitHub repositories module.
 */

export const GITHUB_API_BASE = 'https://api.github.com';
export const DEFAULT_PAGE_SIZE = 30; // GitHub default is 30
export const MAX_SEARCH_RESULTS = 1000; // GitHub Search API caps results to 1000

// API headers
export const DEFAULT_HEADERS: HeadersInit = {
  Accept: 'application/vnd.github+json',
};


