import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import CurrentWeather from "../../src/components/CurrentWeather";
import UnitToggle from "../../src/components/UnitToggle";
import type { Unit } from "../../src/types/weather";

describe("UnitToggle", () => {
	it("marca a unidade ativa com aria-pressed", () => {
		render(<UnitToggle unit="celsius" onChange={vi.fn()} />);

		expect(screen.getByRole("button", { name: /celsius/i })).toHaveAttribute(
			"aria-pressed",
			"true",
		);
		expect(screen.getByRole("button", { name: /fahrenheit/i })).toHaveAttribute(
			"aria-pressed",
			"false",
		);
	});

	it("expõe um grupo com nome acessível", () => {
		render(<UnitToggle unit="celsius" onChange={vi.fn()} />);

		expect(
			screen.getByRole("group", { name: /unidade de temperatura/i }),
		).toBeInTheDocument();
	});

	it("chama onChange com a unidade selecionada ao clicar", async () => {
		const onChange = vi.fn();
		const user = userEvent.setup();
		render(<UnitToggle unit="celsius" onChange={onChange} />);

		await user.click(screen.getByRole("button", { name: /fahrenheit/i }));

		expect(onChange).toHaveBeenCalledWith("fahrenheit");
	});

	it("funciona por teclado (Tab + Enter)", async () => {
		const onChange = vi.fn();
		const user = userEvent.setup();
		render(<UnitToggle unit="celsius" onChange={onChange} />);

		await user.tab();
		await user.tab();
		expect(screen.getByRole("button", { name: /fahrenheit/i })).toHaveFocus();

		await user.keyboard("{Enter}");

		expect(onChange).toHaveBeenCalledWith("fahrenheit");
	});

	it("atualiza o clima atual para Fahrenheit ao clicar em °F", async () => {
		function WeatherWithUnitToggle() {
			const [unit, setUnit] = useState<Unit>("celsius");

			return (
				<>
					<UnitToggle unit={unit} onChange={setUnit} />
					<CurrentWeather
						city={{
							id: 1,
							name: "São Paulo",
							country: "Brasil",
							latitude: -23.55,
							longitude: -46.63,
						}}
						current={{
							time: "2026-08-26T10:00",
							temperature: 0,
							weatherCode: 0,
							humidity: 70,
							windSpeed: 5,
							pressure: 1013,
							precipitation: 0,
						}}
						unit={unit}
					/>
				</>
			);
		}

		const user = userEvent.setup();
		render(<WeatherWithUnitToggle />);

		expect(screen.getByText("0°C")).toBeInTheDocument();
		await user.click(screen.getByRole("button", { name: /fahrenheit/i }));

		expect(screen.getByText("32°F")).toBeInTheDocument();
	});
});
