import "./App.css";
import RepoList from "./components/RepoList";
import Loading from "./components/Loading";
import ErrorMessage from "./components/ErrorMessage";
import { useInfiniteRepos } from "./hooks/useInfiniteRepos";

/**
 * @class App
 * @description Responsive page that lists the most starred GitHub repos created in the last 10 days, with infinite scrolling.
 * @author Nawod Madhuwantha
 */
function App() {
	const { repos, loading, error, hasMore, lastItemRef, createdAfter } =
		useInfiniteRepos(10);

	return (
		<div className="mx-auto min-h-screen max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
			<header className="mb-6">
				<h1 className="text-2xl font-bold tracking-tight">
					Most Starred GitHub Repositories
				</h1>
				<p className="mt-1 text-sm text-gray-600">
					Created after: {createdAfter}
				</p>
			</header>

			{error && <ErrorMessage message={error} />}

			<section
				aria-label="Repository list"
				className="space-y-4"
			>
				{repos.length === 0 && loading ? (
					<Loading />
				) : (
					<RepoList
						repos={repos}
						lastItemRef={lastItemRef}
					/>
				)}
				{(loading || hasMore) && <div ref={(el) => lastItemRef(el)} />}
			</section>

			<footer className="mt-8 border-t border-gray-200 pt-4 text-xs text-gray-500">
				Data from GitHub Search API. This page showcases infinite scrolling and
				Tailwind styling.
			</footer>
		</div>
	);
}

export default App;
