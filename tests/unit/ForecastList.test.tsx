import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ForecastList from "../../src/components/ForecastList";
import { mockWeatherData } from "../../src/mocks/weatherData.mock";

describe("ForecastList", () => {
	it("renderiza um card para cada dia da previsão", () => {
		render(
			<ForecastList
				forecast={mockWeatherData.forecast}
				unit="celsius"
				timezone={mockWeatherData.city.timezone}
			/>,
		);

		expect(screen.getAllByRole("listitem")).toHaveLength(
			mockWeatherData.forecast.length,
		);
	});
});
