export function Loading() {
	return (
		<div className="flex items-center justify-center gap-2 py-4 text-gray-600">
			<span className="inline-block h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:-0.3s]" />
			<span className="inline-block h-2 w-2 animate-bounce rounded-full bg-gray-500 [animation-delay:-0.15s]" />
			<span className="inline-block h-2 w-2 animate-bounce rounded-full bg-gray-600" />
			<span className="ml-2 text-sm">Loading…</span>
		</div>
	);
}

export default Loading;
