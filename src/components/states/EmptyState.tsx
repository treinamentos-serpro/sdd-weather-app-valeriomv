export interface EmptyStateProps {
	title: string;
	hint: string;
}

export default function EmptyState({ title, hint }: EmptyStateProps) {
	return (
		<div className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-6 text-center text-white backdrop-blur-md">
			<span aria-hidden="true" className="text-3xl">
				🔍
			</span>
			<p className="text-lg font-medium">{title}</p>
			<p className="text-sm text-white/70">{hint}</p>
		</div>
	);
}
