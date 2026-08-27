import type { Unit } from "../types/weather";

/** O domínio permanece sempre em Celsius; a conversão é só para apresentação (RF05, RF06). */
export function celsiusToFahrenheit(celsius: number): number {
	return (celsius * 9) / 5 + 32;
}

export function fahrenheitToCelsius(fahrenheit: number): number {
	return ((fahrenheit - 32) * 5) / 9;
}

export function roundTemperature(value: number): number {
	return Math.round(value);
}

/** Converte um valor em Celsius para a unidade de apresentação, já arredondado. */
export function toDisplayTemperature(celsius: number, unit: Unit): number {
	if (!Number.isFinite(celsius)) {
		return 0;
	}

	const converted =
		unit === "fahrenheit" ? celsiusToFahrenheit(celsius) : celsius;
	return roundTemperature(converted);
}

export function unitSymbol(unit: Unit): string {
	return unit === "fahrenheit" ? "°F" : "°C";
}
