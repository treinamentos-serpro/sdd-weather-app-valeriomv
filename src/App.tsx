import { useEffect, useRef, useState } from "react";
import CurrentWeather from "./components/CurrentWeather";
import ForecastList from "./components/ForecastList";
import SearchBar from "./components/SearchBar";
import EmptyState from "./components/states/EmptyState";
import ErrorState from "./components/states/ErrorState";
import LoadingState from "./components/states/LoadingState";
import UnitToggle from "./components/UnitToggle";
import { useWeather } from "./hooks/useWeather";
import type { Unit } from "./types/weather";

export default function App() {
	const { status, data, error, cities, search, selectCity, retry } =
		useWeather();
	const [unit, setUnit] = useState<Unit>("celsius");
	const currentWeatherRef = useRef<HTMLElement>(null);

	useEffect(() => {
		if (status === "success") {
			currentWeatherRef.current?.focus();
		}
	}, [status]);

	const handleSuggestions = (city: string) => {
		void search(city, { autoSelectFirstResult: false });
	};

	return (
		<div className="min-h-screen bg-night-900 text-white">
			<header className="border-b border-white/10 px-4 py-4 sm:px-6">
				<div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-3 md:flex-row md:justify-between">
					<h1 className="text-lg font-semibold tracking-tight sm:text-xl">
						<span aria-hidden="true">☀️</span> Weather App
					</h1>
					<div className="flex w-full max-w-3xl items-center justify-center gap-3 md:justify-end">
						<SearchBar
							onSearch={(city) =>
								void search(city, { autoSelectFirstResult: true })
							}
							onSearchSuggestions={handleSuggestions}
							onSelectCity={selectCity}
							suggestions={cities}
							disabled={status === "loading"}
						/>
						<UnitToggle unit={unit} onChange={setUnit} />
					</div>
				</div>
			</header>

			<main
				aria-busy={status === "loading"}
				className="flex flex-col items-center gap-6 p-6"
			>
				{status === "idle" && (
					<EmptyState
						title="Nenhuma cidade consultada"
						hint="Digite o nome de uma cidade para ver o clima atual."
					/>
				)}
				{status === "loading" && <LoadingState message="Buscando cidade..." />}
				{status === "empty" && (
					<EmptyState
						title="Nenhuma cidade encontrada"
						hint="Verifique o nome digitado e tente novamente."
					/>
				)}
				{status === "error" && (
					<ErrorState
						message={error ?? "Não foi possível buscar o clima agora."}
						onRetry={retry}
					/>
				)}
				{status === "success" && data && (
					<>
						<CurrentWeather
							resultRef={currentWeatherRef}
							city={data.city}
							current={data.current}
							unit={unit}
						/>
						<ForecastList
							forecast={data.forecast}
							unit={unit}
							timezone={data.city.timezone}
						/>
					</>
				)}
			</main>
		</div>
	);
}
