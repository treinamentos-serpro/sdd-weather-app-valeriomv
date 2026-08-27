// Acesso a dados isolado à Open-Meteo: geocoding e forecast (RF01, RF02, RNF06).

import type {
	City,
	CurrentWeather,
	ForecastDay,
	WeatherData,
} from "../types/weather";

const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
const FORECAST_DAYS = 5;
const TIMEOUT_MS = 10_000;
const TIMEOUT_MESSAGE =
	"A conexão demorou mais que o esperado. Verifique sua internet e tente novamente.";
const NETWORK_MESSAGE =
	"Não foi possível conectar ao serviço de clima. Verifique sua internet e tente novamente.";
const INVALID_RESPONSE_MESSAGE =
	"O serviço de clima retornou uma resposta inválida. Tente novamente.";

/** Erro de domínio para falhas de rede, HTTP ou resposta inválida do serviço de clima. */
export class WeatherServiceError extends Error {
	constructor(message: string) {
		super(message);
		this.name = "WeatherServiceError";
	}
}

/** Envolve fetch com timeout de 10s, convertendo abort e falhas de rede em WeatherServiceError. */
async function fetchWithTimeout(url: string): Promise<Response> {
	const controller = new AbortController();
	const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

	try {
		return await fetch(url, { signal: controller.signal });
	} catch (error) {
		if (
			error &&
			typeof error === "object" &&
			"name" in error &&
			error.name === "AbortError"
		) {
			throw new WeatherServiceError(TIMEOUT_MESSAGE);
		}
		throw new WeatherServiceError(NETWORK_MESSAGE);
	} finally {
		clearTimeout(timeoutId);
	}
}

async function parseJson<T>(response: Response): Promise<T> {
	try {
		return (await response.json()) as T;
	} catch {
		throw new WeatherServiceError(INVALID_RESPONSE_MESSAGE);
	}
}

interface GeocodingResult {
	id?: number | null;
	name?: string | null;
	country?: string | null;
	admin1?: string | null;
	latitude?: number | null;
	longitude?: number | null;
	timezone?: string | null;
}

interface GeocodingResponse {
	results?: Array<GeocodingResult | null> | null;
}

function safeNumber(value: number | null | undefined): number {
	return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

function safeText(value: string | null | undefined, fallback: string): string {
	return typeof value === "string" && value.trim() !== "" ? value : fallback;
}

function mapCity(result: GeocodingResult | null, index: number): City {
	return {
		id: result?.id ?? index,
		name: safeText(result?.name, "Cidade desconhecida"),
		country: safeText(result?.country, "País desconhecido"),
		admin1: safeText(result?.admin1, "Região desconhecida"),
		latitude: safeNumber(result?.latitude),
		longitude: safeNumber(result?.longitude),
		timezone:
			typeof result?.timezone === "string" && result.timezone.trim() !== ""
				? result.timezone
				: undefined,
	};
}

/** Busca cidades pelo nome no geocoding da Open-Meteo; input vazio não chama a rede. */
export async function searchCities(name: string): Promise<City[]> {
	const trimmed = name.trim();
	if (trimmed === "") {
		return [];
	}

	const url = `${GEOCODING_URL}?name=${encodeURIComponent(trimmed)}&count=5&language=pt&format=json`;

	const response = await fetchWithTimeout(url);

	if (!response.ok) {
		throw new WeatherServiceError("Falha ao buscar cidades. Tente novamente.");
	}

	const data = await parseJson<GeocodingResponse>(response);
	return (data.results ?? [])
		.filter((result): result is GeocodingResult | null => result !== undefined)
		.map(mapCity);
}

interface ForecastCurrent {
	time?: string | null;
	temperature_2m?: number | null;
	relative_humidity_2m?: number | null;
	wind_speed_10m?: number | null;
	surface_pressure?: number | null;
	precipitation?: number | null;
	weather_code?: number | null;
}

interface ForecastDaily {
	time?: Array<string | null> | null;
	weather_code?: Array<number | null> | null;
	temperature_2m_max?: Array<number | null> | null;
	temperature_2m_min?: Array<number | null> | null;
	precipitation_probability_max?: Array<number | null> | null;
}

interface ForecastResponse {
	current?: ForecastCurrent;
	daily?: ForecastDaily;
}

function mapCurrent(current: ForecastCurrent): CurrentWeather {
	return {
		time: safeText(current.time, "—"),
		temperature: safeNumber(current.temperature_2m),
		weatherCode: safeNumber(current.weather_code),
		humidity: safeNumber(current.relative_humidity_2m),
		windSpeed: safeNumber(current.wind_speed_10m),
		pressure: safeNumber(current.surface_pressure),
		precipitation: safeNumber(current.precipitation),
	};
}

function mapForecast(daily: ForecastDaily): ForecastDay[] {
	const dates = Array.isArray(daily.time) ? daily.time : [];
	const weatherCodes = Array.isArray(daily.weather_code)
		? daily.weather_code
		: [];
	const maximums = Array.isArray(daily.temperature_2m_max)
		? daily.temperature_2m_max
		: [];
	const minimums = Array.isArray(daily.temperature_2m_min)
		? daily.temperature_2m_min
		: [];
	const precipitation = Array.isArray(daily.precipitation_probability_max)
		? daily.precipitation_probability_max
		: [];

	return Array.from({ length: FORECAST_DAYS }, (_, index) => ({
		date: safeText(dates[index], `missing-${index}`),
		min: safeNumber(minimums[index]),
		max: safeNumber(maximums[index]),
		weatherCode: safeNumber(weatherCodes[index]),
		precipitationProbability: safeNumber(precipitation[index]),
	}));
}

function hasCompleteForecast(daily: ForecastDaily): boolean {
	const series = [
		daily.time,
		daily.weather_code,
		daily.temperature_2m_max,
		daily.temperature_2m_min,
	];

	return series.every(
		(values) =>
			Array.isArray(values) &&
			values.length === FORECAST_DAYS &&
			values.every((value) => value !== null && value !== undefined),
	);
}

/** Busca o clima atual e a previsão de 5 dias para as coordenadas da cidade. */
export async function getWeather(city: City): Promise<WeatherData> {
	const url =
		`${FORECAST_URL}?latitude=${city.latitude}&longitude=${city.longitude}` +
		"&current=temperature_2m,relative_humidity_2m,wind_speed_10m,surface_pressure,precipitation,weather_code" +
		"&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max" +
		`&forecast_days=${FORECAST_DAYS}&timezone=auto`;

	const response = await fetchWithTimeout(url);

	if (!response.ok) {
		throw new WeatherServiceError(
			"Falha ao buscar a previsão do tempo. Tente novamente.",
		);
	}

	const data = await parseJson<ForecastResponse>(response);
	if (!data.current || !data.daily) {
		throw new WeatherServiceError(
			"Resposta incompleta do serviço de previsão do tempo.",
		);
	}

	if (!hasCompleteForecast(data.daily)) {
		throw new WeatherServiceError(
			"Resposta incompleta do serviço de previsão do tempo.",
		);
	}

	const forecast = mapForecast(data.daily);

	return {
		city,
		current: mapCurrent(data.current),
		forecast,
	};
}
