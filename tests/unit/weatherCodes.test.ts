import { describe, expect, it } from "vitest";
import {
	getWeatherDescription,
	getWeatherIcon,
} from "../../src/lib/weatherCodes";

describe("weatherCodes", () => {
	it("retorna a descrição em pt-BR para códigos conhecidos", () => {
		expect(getWeatherDescription(0)).toBe("Céu limpo");
		expect(getWeatherDescription(61)).toBe("Chuva leve");
	});

	it("retorna um ícone para códigos conhecidos", () => {
		expect(getWeatherIcon(0)).toBe("☀️");
		expect(getWeatherIcon(95)).toBe("⛈️");
	});

	it("não lança exceção para código desconhecido e retorna fallback seguro", () => {
		expect(() => getWeatherDescription(9999)).not.toThrow();
		expect(getWeatherDescription(9999)).toBe("Condição desconhecida");
		expect(getWeatherIcon(9999)).toBe("❓");
	});
});
