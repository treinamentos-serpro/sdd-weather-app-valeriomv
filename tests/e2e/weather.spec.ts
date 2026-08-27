import { expect, test } from "@playwright/test";

test("busca uma cidade, exibe a previsão e converte a temperatura", async ({
	page,
}) => {
	await page.route(
		"**/geocoding-api.open-meteo.com/v1/search**",
		async (route) => {
			await route.fulfill({
				status: 200,
				contentType: "application/json",
				body: JSON.stringify({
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
			});
		},
	);

	await page.route("**/api.open-meteo.com/v1/forecast**", async (route) => {
		await route.fulfill({
			status: 200,
			contentType: "application/json",
			body: JSON.stringify({
				current: {
					time: "2026-08-26T10:00",
					temperature_2m: 0,
					relative_humidity_2m: 70,
					wind_speed_10m: 5,
					surface_pressure: 1013,
					precipitation: 0,
					weather_code: 0,
				},
				daily: {
					time: [
						"2026-08-26",
						"2026-08-27",
						"2026-08-28",
						"2026-08-29",
						"2026-08-30",
					],
					weather_code: [0, 1, 2, 3, 61],
					temperature_2m_max: [10, 11, 12, 13, 14],
					temperature_2m_min: [-2, -1, 0, 1, 2],
					precipitation_probability_max: [0, 10, 20, 30, 40],
				},
			}),
		});
	});

	await page.goto("/");
	await page.getByRole("combobox", { name: "Cidade" }).fill("São Paulo");
	await page.getByRole("button", { name: "Buscar" }).click();

	await expect(page.getByText("São Paulo, São Paulo, Brasil")).toBeVisible();
	await expect(
		page.getByRole("list", { name: "Previsão de 5 dias" }),
	).toBeVisible();

	await page.getByRole("button", { name: /fahrenheit/i }).click();
	await expect(page.getByText("32°F")).toBeVisible();
});

test("mostra estado vazio quando geocoding não retorna results", async ({
	page,
}) => {
	await page.route(
		"**/geocoding-api.open-meteo.com/v1/search**",
		async (route) => {
			await route.fulfill({
				status: 200,
				contentType: "application/json",
				body: JSON.stringify({}),
			});
		},
	);

	await page.goto("/");
	await page.getByRole("combobox", { name: "Cidade" }).fill("Atlantis");
	await page.getByRole("button", { name: "Buscar" }).click();

	await expect(page.getByText("Nenhuma cidade encontrada")).toBeVisible();
});

test("rejeita busca vazia e composta apenas por espaços", async ({ page }) => {
	await page.goto("/");
	const searchbox = page.getByRole("combobox", { name: "Cidade" });

	await page.getByRole("button", { name: "Buscar" }).click();
	await expect(page.getByRole("alert")).toHaveText(
		"Digite o nome de uma cidade.",
	);

	await searchbox.fill("   ");
	await page.getByRole("button", { name: "Buscar" }).click();
	await expect(page.getByRole("alert")).toHaveText(
		"Digite o nome de uma cidade.",
	);
});

test("codifica caracteres especiais antes de consultar o geocoding", async ({
	page,
}) => {
	let requestedName = "";
	await page.route(
		"**/geocoding-api.open-meteo.com/v1/search**",
		async (route) => {
			requestedName =
				new URL(route.request().url()).searchParams.get("name") ?? "";
			await route.fulfill({
				status: 200,
				contentType: "application/json",
				body: JSON.stringify({ results: [] }),
			});
		},
	);

	await page.goto("/");
	await page
		.getByRole("combobox", { name: "Cidade" })
		.fill("São Tomé & Príncipe");
	await page.getByRole("button", { name: "Buscar" }).click();

	await expect(page.getByText("Nenhuma cidade encontrada")).toBeVisible();
	expect(requestedName).toBe("São Tomé & Príncipe");
});

test("trata forecast incompleto como erro sem exibir previsão parcial", async ({
	page,
}) => {
	await page.route(
		"**/geocoding-api.open-meteo.com/v1/search**",
		async (route) => {
			await route.fulfill({
				status: 200,
				contentType: "application/json",
				body: JSON.stringify({
					results: [
						{
							id: 1,
							name: "São Paulo",
							country: "Brasil",
							latitude: -23.55,
							longitude: -46.63,
						},
					],
				}),
			});
		},
	);
	await page.route("**/api.open-meteo.com/v1/forecast**", async (route) => {
		await route.fulfill({
			status: 200,
			contentType: "application/json",
			body: JSON.stringify({
				current: {
					time: "2026-08-26T10:00",
					temperature_2m: 20,
					relative_humidity_2m: 70,
					wind_speed_10m: 5,
					surface_pressure: 1013,
					precipitation: 0,
					weather_code: 0,
				},
				daily: {
					time: ["2026-08-26", "2026-08-27", "2026-08-28", "2026-08-29"],
					weather_code: [0, 1, 2, 3],
					temperature_2m_max: [24, 25, 26, 27],
					temperature_2m_min: [12, 13, 14, 15],
					precipitation_probability_max: [0, 10, 20, 30],
				},
			}),
		});
	});

	await page.goto("/");
	await page.getByRole("combobox", { name: "Cidade" }).fill("São Paulo");
	await page.getByRole("button", { name: "Buscar" }).click();

	await expect(page.getByRole("alert")).toContainText("Resposta incompleta");
	await expect(
		page.getByRole("list", { name: "Previsão de 5 dias" }),
	).not.toBeVisible();
});

test.describe("fluxo principal no mobile", () => {
	test.use({ viewport: { width: 375, height: 812 } });

	test("renderiza o clima corretamente em 375x812", async ({ page }) => {
		await page.route(
			"**/geocoding-api.open-meteo.com/v1/search**",
			async (route) => {
				await route.fulfill({
					status: 200,
					contentType: "application/json",
					body: JSON.stringify({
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
				});
			},
		);

		await page.route("**/api.open-meteo.com/v1/forecast**", async (route) => {
			await route.fulfill({
				status: 200,
				contentType: "application/json",
				body: JSON.stringify({
					current: {
						time: "2026-08-26T10:00",
						temperature_2m: 18,
						relative_humidity_2m: 70,
						wind_speed_10m: 5,
						surface_pressure: 1013,
						precipitation: 0,
						weather_code: 0,
					},
					daily: {
						time: [
							"2026-08-26",
							"2026-08-27",
							"2026-08-28",
							"2026-08-29",
							"2026-08-30",
						],
						weather_code: [0, 1, 2, 3, 61],
						temperature_2m_max: [24, 25, 26, 27, 28],
						temperature_2m_min: [12, 13, 14, 15, 16],
						precipitation_probability_max: [0, 10, 20, 30, 40],
					},
				}),
			});
		});

		await page.goto("/");
		await page.getByRole("combobox", { name: "Cidade" }).fill("São Paulo");
		await page.getByRole("button", { name: "Buscar" }).click();

		await expect(
			page.getByRole("region", { name: "Clima atual em São Paulo" }),
		).toBeVisible();
		await expect(page.getByText("São Paulo, São Paulo, Brasil")).toBeVisible();
		await expect(page.getByText("18°C")).toBeVisible();
		await expect(
			page.getByRole("list", { name: "Previsão de 5 dias" }),
		).toBeVisible();
	});
});
