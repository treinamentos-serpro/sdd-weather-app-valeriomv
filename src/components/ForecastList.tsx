import type { ForecastDay, Unit } from "../types/weather";
import ForecastCard from "./ForecastCard";

export interface ForecastListProps {
	forecast: ForecastDay[];
	unit: Unit;
	timezone?: string;
}

export default function ForecastList({
	forecast,
	unit,
	timezone,
}: ForecastListProps) {
	return (
		<ul
			aria-label="Previsão de 5 dias"
			className="grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
		>
			{forecast.map((day) => (
				<li key={day.date}>
					<ForecastCard day={day} unit={unit} timezone={timezone} />
				</li>
			))}
		</ul>
	);
}
