import { describe, expect, it } from "vitest";
import {
	celsiusToFahrenheit,
	fahrenheitToCelsius,
	roundTemperature,
	toDisplayTemperature,
	unitSymbol,
} from "../../src/lib/temperature";

describe("temperature", () => {
	it("converte Celsius para Fahrenheit", () => {
		expect(celsiusToFahrenheit(0)).toBe(32);
		expect(celsiusToFahrenheit(100)).toBe(212);
		expect(celsiusToFahrenheit(-40)).toBe(-40);
	});

	it("converte Fahrenheit para Celsius", () => {
		expect(fahrenheitToCelsius(32)).toBe(0);
		expect(fahrenheitToCelsius(212)).toBe(100);
	});

	it("arredonda valores decimais", () => {
		expect(roundTemperature(19.4)).toBe(19);
		expect(roundTemperature(19.5)).toBe(20);
	});

	it("exibe o valor em Celsius sem converter", () => {
		expect(toDisplayTemperature(19.4, "celsius")).toBe(19);
		expect(toDisplayTemperature(19.6, "celsius")).toBe(20);
	});

	it("converte e arredonda o valor para Fahrenheit", () => {
		expect(toDisplayTemperature(0, "fahrenheit")).toBe(32);
		expect(toDisplayTemperature(100, "fahrenheit")).toBe(212);
		expect(toDisplayTemperature(-40, "fahrenheit")).toBe(-40);
		expect(toDisplayTemperature(19.4, "fahrenheit")).toBe(67);
	});

	it("retorna o símbolo que identifica cada unidade", () => {
		expect(unitSymbol("celsius")).toBe("°C");
		expect(unitSymbol("fahrenheit")).toBe("°F");
	});

	it("permite formatar a temperatura arredondada com seu símbolo", () => {
		const celsius = 19.4;
		const unit = "fahrenheit" as const;

		expect(`${toDisplayTemperature(celsius, unit)} ${unitSymbol(unit)}`).toBe(
			"67 °F",
		);
	});
});
