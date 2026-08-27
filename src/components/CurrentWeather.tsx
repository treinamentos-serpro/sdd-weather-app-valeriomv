import type { Ref } from "react";
import { toDisplayTemperature, unitSymbol } from "../lib/temperature";
import { getWeatherDescription, getWeatherIcon } from "../lib/weatherCodes";
import type {
	City,
	CurrentWeather as CurrentWeatherData,
	Unit,
} from "../types/weather";

export interface CurrentWeatherProps {
	city: City;
	current: CurrentWeatherData;
	unit: Unit;
	resultRef?: Ref<HTMLElement>;
}

export default function CurrentWeather({
	city,
	current,
	unit,
	resultRef,
}: CurrentWeatherProps) {
	const temperature = toDisplayTemperature(current.temperature, unit);
	const description = getWeatherDescription(current.weatherCode);
	const icon = getWeatherIcon(current.weatherCode);
	const location = [city.name, city.admin1, city.country]
		.filter(Boolean)
		.join(", ");

	return (
		<section
			ref={resultRef}
			aria-label={`Clima atual em ${city.name}`}
			tabIndex={-1}
			className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-6 text-white backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-sky-300 focus:ring-offset-2 focus:ring-offset-night-900"
		>
			<header className="flex flex-col items-center gap-1 text-center">
				<h2 className="text-lg font-medium text-white/80">{location}</h2>
				<div className="flex flex-wrap items-center justify-center gap-3">
					<span
						aria-hidden="true"
						className="text-5xl leading-none sm:text-6xl"
					>
						{icon}
					</span>
					<p className="text-5xl font-semibold leading-none sm:text-6xl md:text-7xl">
						{temperature}
						{unitSymbol(unit)}
					</p>
				</div>
				<p className="text-base text-white/80">{description}</p>
			</header>

			<dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
				<div className="flex flex-col items-center gap-1 rounded-lg bg-white/5 p-3">
					<dt className="text-xs uppercase tracking-wide text-white/60">
						Umidade
					</dt>
					<dd className="text-lg font-medium">{current.humidity}%</dd>
				</div>
				<div className="flex flex-col items-center gap-1 rounded-lg bg-white/5 p-3">
					<dt className="text-xs uppercase tracking-wide text-white/60">
						Vento
					</dt>
					<dd className="text-lg font-medium">{current.windSpeed} km/h</dd>
				</div>
				<div className="flex flex-col items-center gap-1 rounded-lg bg-white/5 p-3">
					<dt className="text-xs uppercase tracking-wide text-white/60">
						Precipitação
					</dt>
					<dd className="text-lg font-medium">{current.precipitation} mm</dd>
				</div>
				<div className="flex flex-col items-center gap-1 rounded-lg bg-white/5 p-3">
					<dt className="text-xs uppercase tracking-wide text-white/60">
						Pressão
					</dt>
					<dd className="text-lg font-medium">{current.pressure} hPa</dd>
				</div>
			</dl>
		</section>
	);
}
