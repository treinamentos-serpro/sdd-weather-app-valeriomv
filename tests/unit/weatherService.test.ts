import { afterEach, describe, expect, it, vi } from "vitest";
import {
	getWeather,
	searchCities,
	WeatherServiceError,
} from "../../src/services/weatherService";
import type { City } from "../../src/types/weather";

const city: City = {
	id: 1,
	name: "São Paulo",
	country: "Brasil",
	admin1: "São Paulo",
	latitude: -23.55,
	longitude: -46.63,
	timezone: "America/Sao_Paulo",
};

function mockFetchResponse(payload: unknown, ok = true): Response {
	return new Response(JSON.stringify(payload), {
		status: ok ? 200 : 500,
		headers: { "Content-Type": "application/json" },
	});
}

function forecastPayload() {
	return {
		current: {
			time: "2026-08-26T10:00",
			temperature_2m: 19.4,
			relative_humidity_2m: 72,
			wind_speed_10m: 8.1,
			surface_pressure: 1012.3,
			precipitation: 0.2,
			weather_code: 2,
		},
		daily: {
			time: [
				"2026-08-26",
				"2026-08-27",
				"2026-08-28",
				"2026-08-29",
				"2026-08-30",
			],
			weather_code: [2, 61, 3, 1, 0],
			temperature_2m_max: [24.1, 22, 21.3, 20.7, 23.6],
			temperature_2m_min: [16.2, 15.8, 14.5, 13.9, 15.1],
			precipitation_probability_max: [20, null, 40, 10, 5],
		},
	};
}

afterEach(() => {
	vi.useRealTimers();
	vi.unstubAllGlobals();
});

describe("searchCities", () => {
	it("não chama fetch para input vazio ou apenas com espaços", async () => {
		const fetchMock = vi.fn();
		vi.stubGlobal("fetch", fetchMock);

		expect(await searchCities("   ")).toEqual([]);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it("mapeia os resultados de geocodificação", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			mockFetchResponse({
				results: [
					{
						id: 1,
						name: "São Paulo",
						country: "Brasil",
						admin1: "São Paulo",
						latitude: -23.55,
						longitude: -46.63,
						timezone: "America/Sao_Paulo",
					},
				],
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		expect(await searchCities(" São Paulo ")).toEqual([city]);
		expect(fetchMock).toHaveBeenCalledOnce();
		expect(fetchMock.mock.calls[0][0]).toContain("name=S%C3%A3o%20Paulo");
	});

	it("codifica caracteres especiais na busca de cidade", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(mockFetchResponse({ results: [] }));
		vi.stubGlobal("fetch", fetchMock);

		await searchCities("São Tomé & Príncipe");

		expect(new URL(fetchMock.mock.calls[0][0]).searchParams.get("name")).toBe(
			"São Tomé & Príncipe",
		);
	});

	it("retorna lista vazia quando results não é informado", async () => {
		vi.stubGlobal("fetch", vi.fn().mockResolvedValue(mockFetchResponse({})));

		expect(await searchCities("Cidade inexistente")).toEqual([]);
	});

	it("normaliza campos opcionais ausentes da cidade", async () => {
		vi.stubGlobal(
			"fetch",
			vi
				.fn()
				.mockResolvedValue(
					mockFetchResponse({ results: [{ id: null, name: null }] }),
				),
		);

		expect(await searchCities("Cidade")).toEqual([
			expect.objectContaining({
				id: 0,
				name: "Cidade desconhecida",
				country: "País desconhecido",
				admin1: "Região desconhecida",
				latitude: 0,
				longitude: 0,
			}),
		]);
	});

	it("lança WeatherServiceError para resposta não-ok", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn().mockResolvedValue(mockFetchResponse({}, false)),
		);

		await expect(searchCities("São Paulo")).rejects.toBeInstanceOf(
			WeatherServiceError,
		);
	});

	it("lança WeatherServiceError para falha de rede", async () => {
		vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));

		await expect(searchCities("São Paulo")).rejects.toMatchObject({
			name: "WeatherServiceError",
			message:
				"Não foi possível conectar ao serviço de clima. Verifique sua internet e tente novamente.",
		});
	});

	it("informa quando a busca excede o timeout", async () => {
		vi.useFakeTimers();
		vi.stubGlobal(
			"fetch",
			vi.fn(
				(_: RequestInfo | URL, init?: RequestInit) =>
					new Promise<Response>((_, reject) => {
						init?.signal?.addEventListener("abort", () =>
							reject(
								Object.assign(new Error("Aborted"), { name: "AbortError" }),
							),
						);
					}),
			),
		);

		const request = searchCities("São Paulo");
		const result = expect(request).rejects.toMatchObject({
			message:
				"A conexão demorou mais que o esperado. Verifique sua internet e tente novamente.",
		});
		await vi.advanceTimersByTimeAsync(10_000);

		await result;
	});
});

describe("getWeather", () => {
	it("mapeia o clima atual e cinco dias de previsão", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn().mockResolvedValue(mockFetchResponse(forecastPayload())),
		);

		const weather = await getWeather(city);

		expect(weather.city).toEqual(city);
		expect(weather.current).toEqual({
			time: "2026-08-26T10:00",
			temperature: 19.4,
			weatherCode: 2,
			humidity: 72,
			windSpeed: 8.1,
			pressure: 1012.3,
			precipitation: 0.2,
		});
		expect(weather.forecast).toHaveLength(5);
		expect(weather.forecast[0]).toEqual({
			date: "2026-08-26",
			min: 16.2,
			max: 24.1,
			weatherCode: 2,
			precipitationProbability: 20,
		});
	});

	it("converte precipitação diária null para zero", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn().mockResolvedValue(mockFetchResponse(forecastPayload())),
		);

		const weather = await getWeather(city);

		expect(weather.forecast[1].precipitationProbability).toBe(0);
	});

	it("usa zero para campos atuais ausentes", async () => {
		const payload = {
			current: { temperature_2m: null, weather_code: null },
			daily: forecastPayload().daily,
		};
		vi.stubGlobal(
			"fetch",
			vi.fn().mockResolvedValue(mockFetchResponse(payload)),
		);

		const weather = await getWeather(city);

		expect(weather.current).toEqual({
			time: "—",
			temperature: 0,
			weatherCode: 0,
			humidity: 0,
			windSpeed: 0,
			pressure: 0,
			precipitation: 0,
		});
		expect(weather.forecast).toHaveLength(5);
	});

	it("lança WeatherServiceError para resposta meteorológica não-ok", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn().mockResolvedValue(mockFetchResponse({}, false)),
		);

		await expect(getWeather(city)).rejects.toBeInstanceOf(WeatherServiceError);
	});

	it("usa zero quando uma métrica atual está ausente", async () => {
		const payload = {
			...forecastPayload(),
			current: { ...forecastPayload().current, temperature_2m: undefined },
		};
		vi.stubGlobal(
			"fetch",
			vi.fn().mockResolvedValue(mockFetchResponse(payload)),
		);

		expect((await getWeather(city)).current.temperature).toBe(0);
	});

	it.each([
		[
			"menos de cinco dias",
			{
				...forecastPayload(),
				daily: {
					...forecastPayload().daily,
					time: forecastPayload().daily.time.slice(0, 4),
				},
			},
		],
		[
			"uma série diária incompleta",
			{
				...forecastPayload(),
				daily: {
					...forecastPayload().daily,
					temperature_2m_max: [24.1, 22, 21.3, 20.7],
				},
			},
		],
	])("rejeita forecast quando há %s", async (_description, payload) => {
		vi.stubGlobal(
			"fetch",
			vi.fn().mockResolvedValue(mockFetchResponse(payload)),
		);

		await expect(getWeather(city)).rejects.toBeInstanceOf(WeatherServiceError);
	});

	it.each([
		["current", { daily: forecastPayload().daily }],
		["daily", { current: forecastPayload().current }],
	])("lança WeatherServiceError quando %s está ausente", async (_missingPart, payload) => {
		vi.stubGlobal(
			"fetch",
			vi.fn().mockResolvedValue(mockFetchResponse(payload)),
		);

		await expect(getWeather(city)).rejects.toBeInstanceOf(WeatherServiceError);
	});
});
