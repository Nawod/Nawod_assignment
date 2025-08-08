import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { DEFAULT_PAGE_SIZE, MAX_SEARCH_RESULTS } from '../shared/constants';
import type { RepositorySummary } from '../shared/types';
import { daysAgo, formatAsYyyyMmDd } from '../shared/date';
import { fetchTopStarredRepos } from '../services/githubService';

interface UseInfiniteReposResult {
  repos: RepositorySummary[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  lastItemRef: (node: Element | null) => void;
  createdAfter: string; // YYYY-MM-DD
}

/**
 * Hook that fetches repositories created in the last N days and exposes an infinite scroll API.
 */
export function useInfiniteRepos(daysWindow: number = 10): UseInfiniteReposResult {
  const createdAfter = useMemo(() => formatAsYyyyMmDd(daysAgo(daysWindow)), [daysWindow]);

  const [page, setPage] = useState(1);
  const [repos, setRepos] = useState<RepositorySummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalCount, setTotalCount] = useState(0);

  const observerRef = useRef<IntersectionObserver | null>(null);

  // Reset when date window changes
  useEffect(() => {
    setPage(1);
    setRepos([]);
    setTotalCount(0);
    setError(null);
  }, [createdAfter]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        setLoading(true);
        setError(null);
        const { items, totalCount: apiTotal } = await fetchTopStarredRepos({
          createdAfter,
          page,
          perPage: DEFAULT_PAGE_SIZE,
        });
        if (cancelled) return;
        setTotalCount(apiTotal);
        setRepos(prev => (page === 1 ? items : [...prev, ...items]));
      } catch (e) {
        if (cancelled) return;
        setError(e instanceof Error ? e.message : 'Unknown error');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [createdAfter, page]);

  const hasMore = useMemo(() => {
    const hardCap = Math.min(totalCount, MAX_SEARCH_RESULTS);
    return repos.length < hardCap;
  }, [repos.length, totalCount]);

  const lastItemRef = useCallback((node: Element | null) => {
    if (loading) return;
    if (observerRef.current) observerRef.current.disconnect();
    observerRef.current = new IntersectionObserver(entries => {
      if (entries[0]?.isIntersecting && hasMore && !loading) {
        setPage(prev => prev + 1);
      }
    });
    if (node) observerRef.current.observe(node);
  }, [loading, hasMore]);

  return { repos, loading, error, hasMore, lastItemRef, createdAfter };
}


