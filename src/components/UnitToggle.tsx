import type { Unit } from "../types/weather";

export interface UnitToggleProps {
	unit: Unit;
	onChange: (unit: Unit) => void;
}

const OPTIONS: { unit: Unit; label: string }[] = [
	{ unit: "celsius", label: "°C" },
	{ unit: "fahrenheit", label: "°F" },
];

export default function UnitToggle({ unit, onChange }: UnitToggleProps) {
	return (
		// biome-ignore lint/a11y/useSemanticElements: role="group" com aria-label é o padrão ARIA exigido para o toggle.
		<div
			role="group"
			aria-label="Unidade de temperatura"
			className="inline-flex gap-1 rounded-lg border border-white/10 bg-white/5 p-1 backdrop-blur-md"
		>
			{OPTIONS.map((option) => {
				const isActive = option.unit === unit;

				return (
					<button
						key={option.unit}
						type="button"
						aria-label={`${isActive ? "Selecionado: " : "Selecionar "}${option.unit === "celsius" ? "Celsius" : "Fahrenheit"}`}
						aria-pressed={isActive}
						onClick={() => onChange(option.unit)}
						className={`min-h-11 min-w-11 rounded-md px-3 py-2 font-medium text-white transition-colors focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-night-900 focus-visible:outline-none ${
							isActive ? "bg-accent-500/80" : "bg-transparent hover:bg-white/10"
						}`}
					>
						{option.label}
					</button>
				);
			})}
		</div>
	);
}
