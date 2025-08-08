import { DEFAULT_HEADERS, DEFAULT_PAGE_SIZE, GITHUB_API_BASE } from '../shared/constants';
import type { SearchRepositoriesResponse } from '../shared/types';

export interface FetchTopStarredParams {
  createdAfter: string; // YYYY-MM-DD
  page?: number;
  perPage?: number;
}

export interface FetchTopStarredResult {
  items: SearchRepositoriesResponse['items'];
  totalCount: number;
}

/**
 * Fetch the most starred GitHub repositories created strictly after the given date.
 */
export async function fetchTopStarredRepos(
  params: FetchTopStarredParams,
): Promise<FetchTopStarredResult> {
  const { createdAfter, page = 1, perPage = DEFAULT_PAGE_SIZE } = params;

  const query = new URLSearchParams({
    q: `created:>${createdAfter}`,
    sort: 'stars',
    order: 'desc',
    page: String(page),
    per_page: String(perPage),
  });

  const url = `${GITHUB_API_BASE}/search/repositories?${query.toString()}`;
  const response = await fetch(url, { headers: DEFAULT_HEADERS });

  if (!response.ok) {
    const message = `GitHub API error (${response.status}): ${response.statusText}`;
    throw new Error(message);
  }

  const data: SearchRepositoriesResponse = await response.json();
  return { items: data.items, totalCount: data.total_count };
}


