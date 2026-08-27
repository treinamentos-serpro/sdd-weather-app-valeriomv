// Formatação pt-BR de datas e números, sem efeitos colaterais (RF04, AC04.4).

/** Formata a data (YYYY-MM-DD) como dia da semana abreviado no timezone da cidade. */
export function formatDayLabel(dateISO: string, timezone?: string): string {
	if (!dateISO || dateISO.startsWith("missing-")) {
		return "—";
	}

	// Usa meio-dia UTC para evitar que o timezone empurre a data para o dia anterior/seguinte.
	const date = new Date(`${dateISO}T12:00:00Z`);
	if (Number.isNaN(date.getTime())) {
		return "—";
	}

	return new Intl.DateTimeFormat("pt-BR", {
		weekday: "short",
		timeZone: timezone,
	}).format(date);
}
