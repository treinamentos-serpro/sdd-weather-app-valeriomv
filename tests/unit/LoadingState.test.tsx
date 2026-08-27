import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import LoadingState from "../../src/components/states/LoadingState";

describe("LoadingState", () => {
	it("expõe um status acessível", () => {
		render(<LoadingState />);

		expect(screen.getByRole("status")).toBeInTheDocument();
		expect(screen.getByRole("status")).toHaveAttribute("aria-live", "polite");
	});

	it("aceita uma mensagem customizada", () => {
		render(<LoadingState message="Buscando cidade..." />);

		expect(screen.getByText("Buscando cidade...")).toBeInTheDocument();
	});
});
