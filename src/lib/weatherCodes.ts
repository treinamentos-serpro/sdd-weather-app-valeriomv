// Descrições e ícones dos códigos WMO usados pela Open-Meteo (RF03, RF04).
const WEATHER_CODES: Record<number, { description: string; icon: string }> = {
	0: { description: "Céu limpo", icon: "☀️" },
	1: { description: "Predominantemente limpo", icon: "🌤️" },
	2: { description: "Parcialmente nublado", icon: "⛅" },
	3: { description: "Nublado", icon: "☁️" },
	45: { description: "Neblina", icon: "🌫️" },
	48: { description: "Neblina com geada", icon: "🌫️" },
	51: { description: "Garoa leve", icon: "🌦️" },
	53: { description: "Garoa moderada", icon: "🌦️" },
	55: { description: "Garoa intensa", icon: "🌧️" },
	56: { description: "Garoa congelante leve", icon: "🌧️" },
	57: { description: "Garoa congelante intensa", icon: "🌧️" },
	61: { description: "Chuva leve", icon: "🌦️" },
	63: { description: "Chuva moderada", icon: "🌧️" },
	65: { description: "Chuva forte", icon: "🌧️" },
	66: { description: "Chuva congelante leve", icon: "🌧️" },
	67: { description: "Chuva congelante forte", icon: "🌧️" },
	71: { description: "Neve leve", icon: "🌨️" },
	73: { description: "Neve moderada", icon: "🌨️" },
	75: { description: "Neve forte", icon: "❄️" },
	77: { description: "Grãos de neve", icon: "❄️" },
	80: { description: "Pancadas de chuva leves", icon: "🌦️" },
	81: { description: "Pancadas de chuva moderadas", icon: "🌧️" },
	82: { description: "Pancadas de chuva violentas", icon: "⛈️" },
	85: { description: "Pancadas de neve leves", icon: "🌨️" },
	86: { description: "Pancadas de neve fortes", icon: "❄️" },
	95: { description: "Trovoada", icon: "⛈️" },
	96: { description: "Trovoada com granizo leve", icon: "⛈️" },
	99: { description: "Trovoada com granizo forte", icon: "⛈️" },
};

const UNKNOWN = { description: "Condição desconhecida", icon: "❓" };

export function getWeatherDescription(code: number): string {
	return (WEATHER_CODES[code] ?? UNKNOWN).description;
}

export function getWeatherIcon(code: number): string {
	return (WEATHER_CODES[code] ?? UNKNOWN).icon;
}
