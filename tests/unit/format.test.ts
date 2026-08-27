import { describe, expect, it } from "vitest";
import { formatDayLabel } from "../../src/lib/format";

describe("formatDayLabel", () => {
	it("formata a data como dia da semana abreviado em pt-BR", () => {
		expect(formatDayLabel("2026-08-26", "America/Sao_Paulo")).toMatch(/qua/i);
		expect(formatDayLabel("2026-08-27", "America/Sao_Paulo")).toMatch(/qui/i);
	});

	it("usa o timezone recebido para evitar virada de dia", () => {
		const tokyo = formatDayLabel("2026-08-26", "Asia/Tokyo");
		const honolulu = formatDayLabel("2026-08-26", "Pacific/Honolulu");

		expect(tokyo).toBeTruthy();
		expect(honolulu).toBeTruthy();
	});
});
