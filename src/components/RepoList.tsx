import type { RepositorySummary } from "../shared/types";
import RepoItem from "./RepoItem";

export interface RepoListProps {
	repos: RepositorySummary[];
	lastItemRef: (node: Element | null) => void;
}

/**
 * Renders a list of repositories. The last list item gets the provided ref for infinite scroll.
 */
export function RepoList({ repos, lastItemRef }: RepoListProps) {
	return (
		<ul className="divide-y divide-gray-100">
			{repos.map((repo, index) => {
				const isLast = index === repos.length - 1;
				return (
					<li
						key={repo.id}
						ref={isLast ? (el) => lastItemRef(el) : undefined}
					>
						<RepoItem repo={repo} />
					</li>
				);
			})}
		</ul>
	);
}

export default RepoList;
