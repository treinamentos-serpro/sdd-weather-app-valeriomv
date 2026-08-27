// Contratos de domínio do Weather App (RF02, RF04, RF05, RNF08).

/** Unidade de apresentação da temperatura; o domínio permanece sempre em Celsius. */
export type Unit = "celsius" | "fahrenheit";

export interface City {
	id: number;
	name: string;
	country: string;
	admin1?: string;
	latitude: number;
	longitude: number;
	timezone?: string;
}

export interface CurrentWeather {
	time: string;
	temperature: number;
	weatherCode: number;
	humidity: number;
	windSpeed: number;
	pressure: number;
	precipitation: number;
}

export interface ForecastDay {
	date: string;
	min: number;
	max: number;
	weatherCode: number;
	precipitationProbability: number;
}

export interface WeatherData {
	city: City;
	current: CurrentWeather;
	/** Deve conter exatamente 5 dias válidos (RF04, AC04.2). */
	forecast: ForecastDay[];
}
