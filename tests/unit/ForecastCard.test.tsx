import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ForecastCard from "../../src/components/ForecastCard";
import { mockWeatherData } from "../../src/mocks/weatherData.mock";

const day = mockWeatherData.forecast[0];

describe("ForecastCard", () => {
	it("renderiza máxima, mínima e probabilidade de chuva em Celsius", () => {
		render(
			<ForecastCard day={day} unit="celsius" timezone="America/Sao_Paulo" />,
		);

		expect(screen.getByText(/24°C/)).toBeInTheDocument();
		expect(screen.getByText(/16°C/)).toBeInTheDocument();
		expect(screen.getByText(/20%/)).toBeInTheDocument();
	});

	it("converte máxima e mínima para Fahrenheit", () => {
		render(
			<ForecastCard day={day} unit="fahrenheit" timezone="America/Sao_Paulo" />,
		);

		expect(screen.getByText(/75°F/)).toBeInTheDocument();
		expect(screen.getByText(/61°F/)).toBeInTheDocument();
	});
});
