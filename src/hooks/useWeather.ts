// Estado de busca, seleção e clima da cidade ativa (RF01, RF02, RF03, RF04, RF07).

import { useCallback, useRef, useState } from "react";
import {
	getWeather,
	searchCities,
	WeatherServiceError,
} from "../services/weatherService";
import type { City, WeatherData } from "../types/weather";

export type WeatherStatus = "idle" | "loading" | "success" | "error" | "empty";

type LastOperation =
	| { type: "search"; name: string; autoSelectFirstResult: boolean }
	| { type: "selectCity"; city: City };

const UNEXPECTED_ERROR_MESSAGE =
	"Não foi possível concluir a operação. Verifique sua conexão e tente novamente.";

export interface UseWeatherResult {
	status: WeatherStatus;
	data: WeatherData | null;
	cities: City[];
	error: string | null;
	query: string;
	search: (
		name: string,
		options?: { autoSelectFirstResult?: boolean },
	) => Promise<void>;
	selectCity: (city: City) => Promise<void>;
	retry: () => void;
}

function toErrorMessage(error: unknown): string {
	return error instanceof WeatherServiceError
		? error.message
		: UNEXPECTED_ERROR_MESSAGE;
}

export function useWeather(): UseWeatherResult {
	const [status, setStatus] = useState<WeatherStatus>("idle");
	const [data, setData] = useState<WeatherData | null>(null);
	const [cities, setCities] = useState<City[]>([]);
	const [error, setError] = useState<string | null>(null);
	const [query, setQuery] = useState("");

	// Descarta respostas de operações antigas (busca ou seleção fora de ordem).
	const requestId = useRef(0);
	const lastOperation = useRef<LastOperation | null>(null);

	const loadWeather = useCallback(async (city: City, id: number) => {
		try {
			const weather = await getWeather(city);
			if (id !== requestId.current) {
				return;
			}
			setData(weather);
			setStatus("success");
		} catch (err) {
			if (id !== requestId.current) {
				return;
			}
			setError(toErrorMessage(err));
			setStatus("error");
		}
	}, []);

	const search = useCallback(
		async (name: string, options: { autoSelectFirstResult?: boolean } = {}) => {
			const { autoSelectFirstResult = true } = options;
			lastOperation.current = {
				type: "search",
				name,
				autoSelectFirstResult,
			};
			const id = ++requestId.current;

			setQuery(name);
			setError(null);

			if (autoSelectFirstResult) {
				setData(null);
				setStatus("loading");
			}

			try {
				const results = await searchCities(name);
				if (id !== requestId.current) {
					return;
				}
				setCities(results);

				if (results.length === 0) {
					if (autoSelectFirstResult) {
						setStatus("empty");
					}
					return;
				}

				if (!autoSelectFirstResult) {
					return;
				}

				await loadWeather(results[0], id);
			} catch (err) {
				if (id !== requestId.current) {
					return;
				}
				setError(toErrorMessage(err));
				if (autoSelectFirstResult) {
					setStatus("error");
				}
			}
		},
		[loadWeather],
	);

	const selectCity = useCallback(
		async (city: City) => {
			lastOperation.current = { type: "selectCity", city };
			const id = ++requestId.current;

			setStatus("loading");
			setError(null);
			setData(null);

			await loadWeather(city, id);
		},
		[loadWeather],
	);

	const retry = useCallback(() => {
		const operation = lastOperation.current;
		if (!operation) {
			return;
		}

		if (operation.type === "search") {
			void search(operation.name, {
				autoSelectFirstResult: operation.autoSelectFirstResult,
			});
		} else {
			void selectCity(operation.city);
		}
	}, [search, selectCity]);

	return { status, data, cities, error, query, search, selectCity, retry };
}
