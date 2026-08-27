import { useEffect, useRef } from "react";

export interface ErrorStateProps {
	message: string;
	onRetry: () => void;
}

export default function ErrorState({ message, onRetry }: ErrorStateProps) {
	const retryButtonRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		// Move o foco para a ação de recuperação assim que o erro aparece (AC07.4).
		retryButtonRef.current?.focus();
	}, []);

	return (
		<div
			role="alert"
			aria-live="assertive"
			className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 text-center text-white backdrop-blur-md"
		>
			<span aria-hidden="true" className="text-3xl">
				⚠️
			</span>
			<p>{message}</p>
			<button
				ref={retryButtonRef}
				type="button"
				onClick={onRetry}
				className="rounded-lg border border-slate-700 bg-accent-500/80 px-4 py-2 font-medium text-white transition-colors hover:bg-accent-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-night-900"
			>
				Tentar novamente
			</button>
		</div>
	);
}
