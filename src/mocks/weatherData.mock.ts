import type { WeatherData } from "../types/weather";

// Dados fictícios de São Paulo para desenvolver a UI sem depender da Open-Meteo.
export const mockWeatherData: WeatherData = {
	city: {
		id: 3448439,
		name: "São Paulo",
		country: "Brasil",
		admin1: "São Paulo",
		latitude: -23.55,
		longitude: -46.63,
		timezone: "America/Sao_Paulo",
	},
	current: {
		time: "2026-08-26T10:00",
		temperature: 19.4,
		weatherCode: 2,
		humidity: 72,
		windSpeed: 8.1,
		pressure: 1012.3,
		precipitation: 0,
	},
	forecast: [
		{
			date: "2026-08-26",
			min: 16.2,
			max: 24.1,
			weatherCode: 2,
			precipitationProbability: 20,
		},
		{
			date: "2026-08-27",
			min: 15.8,
			max: 22.0,
			weatherCode: 61,
			precipitationProbability: 70,
		},
		{
			date: "2026-08-28",
			min: 14.5,
			max: 21.3,
			weatherCode: 3,
			precipitationProbability: 40,
		},
		{
			date: "2026-08-29",
			min: 13.9,
			max: 20.7,
			weatherCode: 1,
			precipitationProbability: 10,
		},
		{
			date: "2026-08-30",
			min: 15.1,
			max: 23.6,
			weatherCode: 0,
			precipitationProbability: 5,
		},
	],
};
