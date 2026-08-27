import {
	type FormEvent,
	type KeyboardEvent as ReactKeyboardEvent,
	useEffect,
	useId,
	useRef,
	useState,
} from "react";
import type { City } from "../types/weather";

const MAX_LENGTH = 100;
const PARTIAL_SEARCH_MIN_LENGTH = 2;
const PARTIAL_SEARCH_DELAY_MS = 300;

export interface SearchBarProps {
	/** Chamado quando o usuário envia a busca manualmente. */
	onSearch: (city: string) => void;
	/** Chamado enquanto digita para buscar sugestões sem selecionar a primeira cidade. */
	onSearchSuggestions?: (city: string) => void;
	onSelectCity?: (city: City) => void;
	suggestions?: City[];
	disabled?: boolean;
}

export default function SearchBar({
	onSearch,
	onSearchSuggestions,
	onSelectCity,
	suggestions = [],
	disabled = false,
}: SearchBarProps) {
	const [value, setValue] = useState("");
	const [error, setError] = useState<string | null>(null);
	const [showSuggestions, setShowSuggestions] = useState(false);
	const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(-1);
	const inputId = useId();
	const errorId = useId();
	const listboxId = useId();
	const partialSearchTimeoutRef = useRef<number | null>(null);
	const formRef = useRef<HTMLFormElement | null>(null);
	const suggestionButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);

	useEffect(() => {
		function handlePointerDown(event: MouseEvent) {
			if (!formRef.current) {
				return;
			}

			if (!formRef.current.contains(event.target as Node)) {
				setShowSuggestions(false);
				setActiveSuggestionIndex(-1);
			}
		}

		function handleKeyDown(event: KeyboardEvent) {
			if (event.key === "Escape") {
				setShowSuggestions(false);
				setActiveSuggestionIndex(-1);
			}
		}

		document.addEventListener("mousedown", handlePointerDown);
		document.addEventListener("keydown", handleKeyDown);

		return () => {
			document.removeEventListener("mousedown", handlePointerDown);
			document.removeEventListener("keydown", handleKeyDown);

			if (partialSearchTimeoutRef.current) {
				window.clearTimeout(partialSearchTimeoutRef.current);
			}
		};
	}, []);

	useEffect(() => {
		if (activeSuggestionIndex < 0) {
			return;
		}

		const activeButton = suggestionButtonRefs.current[activeSuggestionIndex];
		if (activeButton && typeof activeButton.scrollIntoView === "function") {
			activeButton.scrollIntoView({
				block: "nearest",
				behavior: "smooth",
			});
		}
	}, [activeSuggestionIndex]);

	function validateCity(city: string): string | null {
		if (!city) {
			return "Digite o nome de uma cidade.";
		}

		if (city.length > MAX_LENGTH) {
			return `Use no máximo ${MAX_LENGTH} caracteres.`;
		}

		return null;
	}

	function escapeRegex(value: string): string {
		return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	}

	function formatHighlightedText(text: string, query: string) {
		const trimmedQuery = query.trim();
		if (!trimmedQuery) {
			return text;
		}

		const parts = text.split(
			new RegExp(`(${escapeRegex(trimmedQuery)})`, "ig"),
		);
		return parts.map((part, index) => {
			const partStart = parts.slice(0, index).join("").length;
			if (part.toLowerCase() === trimmedQuery.toLowerCase()) {
				return (
					<span key={`${part}-${partStart}`} className="font-bold text-white">
						{part}
					</span>
				);
			}

			return <span key={`${part}-${partStart}`}>{part}</span>;
		});
	}

	function triggerSearch(city: string) {
		const trimmed = city.trim();
		const validationError = validateCity(trimmed);
		if (validationError) {
			setError(validationError);
			return;
		}

		setError(null);
		onSearch(trimmed);
	}

	function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setShowSuggestions(false);
		setActiveSuggestionIndex(-1);
		triggerSearch(value);
	}

	function handleSuggestionClick(city: City) {
		setValue(city.name);
		setShowSuggestions(false);
		setActiveSuggestionIndex(-1);
		setError(null);
		onSelectCity?.(city);
	}

	function handleSuggestionSelection() {
		if (
			activeSuggestionIndex < 0 ||
			activeSuggestionIndex >= suggestions.length
		) {
			return;
		}

		const selectedCity = suggestions[activeSuggestionIndex];
		handleSuggestionClick(selectedCity);
	}

	function handleChange(nextValue: string) {
		setValue(nextValue);
		if (error) setError(null);

		if (partialSearchTimeoutRef.current) {
			window.clearTimeout(partialSearchTimeoutRef.current);
		}

		const trimmed = nextValue.trim();
		if (!trimmed) {
			setShowSuggestions(false);
			setActiveSuggestionIndex(-1);
			return;
		}

		if (trimmed.length < PARTIAL_SEARCH_MIN_LENGTH) {
			setShowSuggestions(false);
			setActiveSuggestionIndex(-1);
			return;
		}

		if (trimmed.length > MAX_LENGTH) {
			setShowSuggestions(false);
			setActiveSuggestionIndex(-1);
			setError(`Use no máximo ${MAX_LENGTH} caracteres.`);
			return;
		}

		setShowSuggestions(true);
		setActiveSuggestionIndex(-1);
		partialSearchTimeoutRef.current = window.setTimeout(() => {
			onSearchSuggestions?.(trimmed);
		}, PARTIAL_SEARCH_DELAY_MS);
	}

	function handleKeyNavigation(event: ReactKeyboardEvent<HTMLInputElement>) {
		if (!showSuggestions || suggestions.length === 0) {
			return;
		}

		if (event.key === "ArrowDown") {
			event.preventDefault();
			setActiveSuggestionIndex((current) =>
				current < suggestions.length - 1 ? current + 1 : 0,
			);
			return;
		}

		if (event.key === "ArrowUp") {
			event.preventDefault();
			setActiveSuggestionIndex((current) =>
				current > 0 ? current - 1 : suggestions.length - 1,
			);
			return;
		}

		if (event.key === "Enter" && activeSuggestionIndex >= 0) {
			event.preventDefault();
			handleSuggestionSelection();
		}
	}

	return (
		// biome-ignore lint/a11y/useSemanticElements: role="search" no form é o padrão ARIA exigido.
		<form
			ref={formRef}
			role="search"
			aria-label="Buscar cidade"
			aria-busy={disabled}
			onSubmit={handleSubmit}
			className="flex w-full max-w-xl flex-col gap-1.5"
		>
			<label
				htmlFor={inputId}
				className="text-xs font-medium uppercase tracking-wide text-white/70"
			>
				Cidade
			</label>
			<div className="flex flex-wrap gap-2">
				<input
					id={inputId}
					type="search"
					role="combobox"
					value={value}
					disabled={disabled}
					onChange={(event) => handleChange(event.target.value)}
					onKeyDown={handleKeyNavigation}
					placeholder="Ex.: São Paulo"
					aria-haspopup="listbox"
					aria-invalid={error !== null}
					aria-describedby={error ? errorId : undefined}
					aria-expanded={showSuggestions && suggestions.length > 0}
					aria-autocomplete="list"
					aria-controls={
						showSuggestions && suggestions.length > 0 ? listboxId : undefined
					}
					aria-activedescendant={
						activeSuggestionIndex >= 0
							? `${listboxId}-${activeSuggestionIndex}`
							: undefined
					}
					className="min-w-[180px] flex-1 rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white placeholder:text-slate-400 backdrop-blur-md outline-none transition-all focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-night-900 disabled:cursor-not-allowed disabled:opacity-50"
				/>
				<button
					type="submit"
					disabled={disabled}
					className="rounded-lg border border-slate-700 bg-accent-500/80 px-3 py-2 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-accent-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-night-900 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-accent-500/80"
				>
					Buscar
				</button>
			</div>
			{showSuggestions && suggestions.length > 0 && (
				<div
					id={listboxId}
					role="listbox"
					aria-label="Sugestões de cidades"
					className="max-h-56 overflow-y-auto rounded-xl border border-white/10 bg-slate-950/85 p-1 text-left shadow-2xl shadow-black/30 backdrop-blur-md"
				>
					{suggestions.map((city, index) => {
						const locationParts = [city.admin1, city.country].filter(Boolean);
						const isActive = activeSuggestionIndex === index;

						return (
							<div key={city.id}>
								<button
									type="button"
									id={`${listboxId}-${index}`}
									role="option"
									aria-selected={isActive}
									ref={(node) => {
										suggestionButtonRefs.current[index] = node;
									}}
									onClick={() => handleSuggestionClick(city)}
									className={[
										"flex w-full flex-col items-start gap-1 rounded-lg px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950",
										isActive
											? "bg-accent-500/20 text-white"
											: "text-white/90 hover:bg-white/5",
									].join(" ")}
								>
									<span className="text-base font-semibold text-white">
										{formatHighlightedText(city.name, value)}
									</span>
									<span className="text-xs text-slate-300">
										{locationParts.join(" • ") || "Localização indisponível"}
									</span>
								</button>
							</div>
						);
					})}
				</div>
			)}
			{error && (
				<p id={errorId} role="alert" className="text-sm text-red-400">
					{error}
				</p>
			)}
		</form>
	);
}
