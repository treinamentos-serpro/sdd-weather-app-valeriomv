import { formatDayLabel } from "../lib/format";
import { toDisplayTemperature, unitSymbol } from "../lib/temperature";
import { getWeatherDescription, getWeatherIcon } from "../lib/weatherCodes";
import type { ForecastDay, Unit } from "../types/weather";

export interface ForecastCardProps {
	day: ForecastDay;
	unit: Unit;
	timezone?: string;
}

export default function ForecastCard({
	day,
	unit,
	timezone,
}: ForecastCardProps) {
	const label = formatDayLabel(day.date, timezone);
	const description = getWeatherDescription(day.weatherCode);
	const icon = getWeatherIcon(day.weatherCode);
	const max = toDisplayTemperature(day.max, unit);
	const min = toDisplayTemperature(day.min, unit);
	const symbol = unitSymbol(unit);

	return (
		<article
			aria-label={`Previsão para ${label}`}
			className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-4 text-white backdrop-blur-md"
		>
			<p className="text-sm font-medium uppercase tracking-wide text-white/70">
				{label}
			</p>
			<span aria-hidden="true" className="text-3xl leading-none">
				{icon}
			</span>
			<p className="sr-only">{description}</p>
			<p className="text-base font-semibold">
				<span className="sr-only">Máxima </span>
				{max}
				{symbol}{" "}
				<span className="font-normal text-white/60">
					<span className="sr-only">mínima </span>/ {min}
					{symbol}
				</span>
			</p>
			<p className="text-xs text-white/60">
				💧 {day.precipitationProbability}%
			</p>
		</article>
	);
}
