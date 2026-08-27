import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "../../src/App";
import { mockWeatherData } from "../../src/mocks/weatherData.mock";
import {
	getWeather,
	searchCities,
	WeatherServiceError,
} from "../../src/services/weatherService";

vi.mock("../../src/services/weatherService", async () => {
	const actual = await vi.importActual<
		typeof import("../../src/services/weatherService")
	>("../../src/services/weatherService");
	return {
		...actual,
		searchCities: vi.fn(),
		getWeather: vi.fn(),
	};
});

const mockedSearchCities = vi.mocked(searchCities);
const mockedGetWeather = vi.mocked(getWeather);

describe("App", () => {
	beforeEach(() => {
		mockedSearchCities.mockReset();
		mockedGetWeather.mockReset();
	});

	it("mostra o estado idle antes de qualquer busca", () => {
		render(<App />);

		expect(screen.getByText(/nenhuma cidade consultada/i)).toBeInTheDocument();
	});

	it("busca a cidade do mock e exibe o clima atual", async () => {
		mockedSearchCities.mockResolvedValue([mockWeatherData.city]);
		mockedGetWeather.mockResolvedValue(mockWeatherData);

		const user = userEvent.setup();
		render(<App />);

		await user.type(
			screen.getByRole("combobox", { name: /cidade/i }),
			mockWeatherData.city.name,
		);
		await user.click(screen.getByRole("button", { name: /buscar/i }));

		await waitFor(() =>
			expect(
				screen.getByLabelText(`Clima atual em ${mockWeatherData.city.name}`),
			).toBeInTheDocument(),
		);
		expect(
			screen.getByRole("region", {
				name: `Clima atual em ${mockWeatherData.city.name}`,
			}),
		).toHaveFocus();
	});

	it("converte clima atual e previsão sem repetir a busca", async () => {
		mockedSearchCities.mockResolvedValue([mockWeatherData.city]);
		mockedGetWeather.mockResolvedValue(mockWeatherData);

		const user = userEvent.setup();
		render(<App />);

		await user.type(
			screen.getByRole("combobox", { name: /cidade/i }),
			mockWeatherData.city.name,
		);
		await user.click(screen.getByRole("button", { name: /buscar/i }));

		await waitFor(() => expect(screen.getByText("19°C")).toBeInTheDocument());
		expect(
			screen.getByRole("article", { name: /previsão para qua/i }),
		).toHaveTextContent("16°C");

		await user.click(screen.getByRole("button", { name: /fahrenheit/i }));

		expect(screen.getByText("67°F")).toBeInTheDocument();
		expect(
			screen.getByRole("article", { name: /previsão para qua/i }),
		).toHaveTextContent("61°F");
		expect(mockedSearchCities).toHaveBeenCalledTimes(1);
		expect(mockedGetWeather).toHaveBeenCalledTimes(1);
	});

	it("mostra estado vazio quando a cidade não é encontrada", async () => {
		mockedSearchCities.mockResolvedValue([]);

		const user = userEvent.setup();
		render(<App />);

		await user.type(
			screen.getByRole("combobox", { name: /cidade/i }),
			"Cidade Inexistente",
		);
		await user.click(screen.getByRole("button", { name: /buscar/i }));

		await waitFor(() =>
			expect(
				screen.getByText(/nenhuma cidade encontrada/i),
			).toBeInTheDocument(),
		);
	});

	it("mostra estado de erro e permite tentar novamente", async () => {
		mockedSearchCities.mockRejectedValue(
			new WeatherServiceError(
				"Não foi possível conectar ao serviço de clima. Verifique sua internet e tente novamente.",
			),
		);

		const user = userEvent.setup();
		render(<App />);

		await user.type(screen.getByRole("combobox", { name: /cidade/i }), "erro");
		await user.click(screen.getByRole("button", { name: /buscar/i }));

		await waitFor(() =>
			expect(screen.getByRole("alert")).toHaveTextContent(
				"Verifique sua internet e tente novamente.",
			),
		);

		mockedSearchCities.mockResolvedValue([mockWeatherData.city]);
		mockedGetWeather.mockResolvedValue(mockWeatherData);

		await user.click(screen.getByRole("button", { name: /tentar novamente/i }));

		await waitFor(() =>
			expect(
				screen.getByLabelText(`Clima atual em ${mockWeatherData.city.name}`),
			).toBeInTheDocument(),
		);
		expect(mockedSearchCities).toHaveBeenCalledTimes(2);
	});
});
