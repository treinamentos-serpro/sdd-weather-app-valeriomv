import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import EmptyState from "../../src/components/states/EmptyState";

describe("EmptyState", () => {
	it("exibe o título e a dica", () => {
		render(
			<EmptyState
				title="Nenhuma cidade encontrada"
				hint="Verifique o nome digitado e tente novamente."
			/>,
		);

		expect(screen.getByText("Nenhuma cidade encontrada")).toBeInTheDocument();
		expect(
			screen.getByText("Verifique o nome digitado e tente novamente."),
		).toBeInTheDocument();
	});
});
