import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import CurrentWeather from "../../src/components/CurrentWeather";
import { mockWeatherData } from "../../src/mocks/weatherData.mock";

describe("CurrentWeather", () => {
	it("renderiza a cidade e a temperatura em Celsius", () => {
		render(
			<CurrentWeather
				city={mockWeatherData.city}
				current={mockWeatherData.current}
				unit="celsius"
			/>,
		);

		expect(screen.getByText(/são paulo/i)).toBeInTheDocument();
		expect(screen.getByText("19°C")).toBeInTheDocument();
		expect(screen.getByText("Parcialmente nublado")).toBeInTheDocument();
	});

	it("converte a temperatura para Fahrenheit", () => {
		render(
			<CurrentWeather
				city={mockWeatherData.city}
				current={mockWeatherData.current}
				unit="fahrenheit"
			/>,
		);

		expect(screen.getByText("67°F")).toBeInTheDocument();
	});

	it("mostra as métricas de umidade, vento, precipitação e pressão", () => {
		render(
			<CurrentWeather
				city={mockWeatherData.city}
				current={mockWeatherData.current}
				unit="celsius"
			/>,
		);

		expect(screen.getByText("72%")).toBeInTheDocument();
		expect(screen.getByText("8.1 km/h")).toBeInTheDocument();
		expect(screen.getByText("0 mm")).toBeInTheDocument();
		expect(screen.getByText("1012.3 hPa")).toBeInTheDocument();
	});
});
