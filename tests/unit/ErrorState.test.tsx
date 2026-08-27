import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import ErrorState from "../../src/components/states/ErrorState";

describe("ErrorState", () => {
	it("exibe a mensagem de erro", () => {
		render(<ErrorState message="Falha de rede." onRetry={vi.fn()} />);

		const alert = screen.getByRole("alert");
		expect(alert).toHaveTextContent("Falha de rede.");
		expect(alert).toHaveAttribute("aria-live", "assertive");
	});

	it("chama onRetry ao clicar em tentar novamente", async () => {
		const onRetry = vi.fn();
		const user = userEvent.setup();
		render(<ErrorState message="Falha de rede." onRetry={onRetry} />);

		await user.click(screen.getByRole("button", { name: /tentar novamente/i }));

		expect(onRetry).toHaveBeenCalledTimes(1);
	});
});
