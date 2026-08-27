import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import SearchBar from "../../src/components/SearchBar";

describe("SearchBar", () => {
	it("não chama onSearch quando o campo está vazio", async () => {
		const onSearch = vi.fn();
		const user = userEvent.setup();
		render(<SearchBar onSearch={onSearch} />);

		await user.click(screen.getByRole("button", { name: /buscar/i }));

		expect(onSearch).not.toHaveBeenCalled();
		expect(screen.getByRole("alert")).toBeInTheDocument();
	});

	it("não chama onSearch quando o campo tem apenas espaços", async () => {
		const onSearch = vi.fn();
		const user = userEvent.setup();
		render(<SearchBar onSearch={onSearch} />);

		await user.type(screen.getByRole("combobox", { name: /cidade/i }), "   ");
		await user.click(screen.getByRole("button", { name: /buscar/i }));

		expect(onSearch).not.toHaveBeenCalled();
	});

	it("chama onSearch com o texto sem espaços nas bordas", async () => {
		const onSearch = vi.fn();
		const user = userEvent.setup();
		render(<SearchBar onSearch={onSearch} />);

		await user.type(
			screen.getByRole("combobox", { name: /cidade/i }),
			"  São Paulo  ",
		);
		await user.click(screen.getByRole("button", { name: /buscar/i }));

		expect(onSearch).toHaveBeenCalledWith("São Paulo");
	});

	it("dispara busca parcial ao digitar quando a cidade já tem pelo menos 2 caracteres", async () => {
		const onSearch = vi.fn();
		const onSearchSuggestions = vi.fn();
		const user = userEvent.setup();
		render(
			<SearchBar
				onSearch={onSearch}
				onSearchSuggestions={onSearchSuggestions}
			/>,
		);

		await user.type(screen.getByRole("combobox", { name: /cidade/i }), "São");

		await waitFor(
			() => expect(onSearchSuggestions).toHaveBeenCalledWith("São"),
			{
				timeout: 1000,
			},
		);
	});

	it("expõe o contrato de combobox e fecha sugestões com Escape", async () => {
		const user = userEvent.setup();
		render(
			<SearchBar
				onSearch={vi.fn()}
				suggestions={[
					{
						id: 1,
						name: "São Paulo",
						country: "Brasil",
						admin1: "SP",
						latitude: 0,
						longitude: 0,
					},
				]}
			/>,
		);

		const input = screen.getByRole("combobox", { name: /cidade/i });
		await user.type(input, "São");

		expect(input).toHaveAttribute("aria-haspopup", "listbox");
		expect(input).toHaveAttribute("aria-expanded", "true");
		expect(screen.getByRole("listbox", { name: /sugestões/i })).toBeVisible();

		await user.keyboard("{Escape}");

		expect(input).toHaveAttribute("aria-expanded", "false");
		expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
	});

	it("permite navegar pelas sugestões com teclado e selecionar a opção ativa com Enter", async () => {
		const onSearch = vi.fn();
		const onSelectCity = vi.fn();
		const user = userEvent.setup();
		render(
			<SearchBar
				onSearch={onSearch}
				onSelectCity={onSelectCity}
				suggestions={[
					{
						id: 1,
						name: "São Paulo",
						country: "Brasil",
						admin1: "SP",
						latitude: 0,
						longitude: 0,
					},
					{
						id: 2,
						name: "Santos",
						country: "Brasil",
						admin1: "SP",
						latitude: 0,
						longitude: 0,
					},
				]}
			/>,
		);

		const input = screen.getByRole("combobox", { name: /cidade/i });
		await user.type(input, "São");
		await user.keyboard("{ArrowDown}{Enter}");

		expect(onSelectCity).toHaveBeenCalledWith(
			expect.objectContaining({ name: "São Paulo" }),
		);
		expect(input).toHaveValue("São Paulo");
	});

	it("rejeita texto com mais de 100 caracteres", async () => {
		const onSearch = vi.fn();
		const user = userEvent.setup();
		render(<SearchBar onSearch={onSearch} />);

		await user.type(
			screen.getByRole("combobox", { name: /cidade/i }),
			"a".repeat(101),
		);
		await user.click(screen.getByRole("button", { name: /buscar/i }));

		expect(onSearch).not.toHaveBeenCalled();
		expect(screen.getByRole("alert")).toBeInTheDocument();
	});

	it("desabilita input e botão quando disabled", () => {
		render(<SearchBar onSearch={vi.fn()} disabled />);

		expect(screen.getByRole("combobox", { name: /cidade/i })).toBeDisabled();
		expect(screen.getByRole("button", { name: /buscar/i })).toBeDisabled();
		expect(
			screen.getByRole("search", { name: /buscar cidade/i }),
		).toHaveAttribute("aria-busy", "true");
	});
});
