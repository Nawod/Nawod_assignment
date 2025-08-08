/**
 * Shared TypeScript interfaces for the GitHub repositories module.
 */

export interface OwnerSummary {
  login: string;
  avatar_url: string;
  html_url: string;
}

export interface RepositorySummary {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  stargazers_count: number;
  html_url: string;
  created_at: string;
  owner: OwnerSummary;
}

export interface SearchRepositoriesResponse {
  total_count: number;
  incomplete_results: boolean;
  items: RepositorySummary[];
}


