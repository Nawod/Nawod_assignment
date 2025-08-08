import type { RepositorySummary } from "../shared/types";

export interface RepoItemProps {
	repo: RepositorySummary;
}

/**
 * Presentational component that renders a single repository row.
 */
export function RepoItem({ repo }: RepoItemProps) {
	return (
		<div className="group flex items-start gap-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md">
			<img
				src={repo.owner.avatar_url}
				alt={`${repo.owner.login} avatar`}
				className="h-12 w-12 flex-none rounded-full border border-gray-200"
				loading="lazy"
			/>
			<div className="min-w-0 flex-1">
				<div className="flex flex-wrap items-center justify-between gap-2">
					<a
						href={repo.html_url}
						target="_blank"
						rel="noreferrer"
						className="truncate text-lg font-semibold text-blue-700 hover:underline"
						title={repo.full_name}
					>
						{repo.full_name}
					</a>
					<span className="inline-flex items-center gap-1 rounded-md bg-yellow-50 px-2 py-1 text-sm font-medium text-yellow-700 ring-1 ring-inset ring-yellow-600/20">
						★ {repo.stargazers_count.toLocaleString()}
					</span>
				</div>
				{repo.description && (
					<p className="mt-1 line-clamp-3 text-sm text-gray-600">
						{repo.description}
					</p>
				)}
				<div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
					<a
						href={repo.owner.html_url}
						target="_blank"
						rel="noreferrer"
						className="hover:underline"
					>
						@{repo.owner.login}
					</a>
					<span aria-hidden>•</span>
					<span>Created: {new Date(repo.created_at).toLocaleDateString()}</span>
				</div>
			</div>
		</div>
	);
}

export default RepoItem;
