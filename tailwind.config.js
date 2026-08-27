/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{ts,tsx}"],
	darkMode: "class",
	theme: {
		extend: {
			colors: {
				night: {
					800: "#1a1f2e",
					900: "#0f1420",
				},
				accent: {
					400: "#60a5fa",
					500: "#3b82f6",
				},
				sun: "#fbbf24",
			},
			fontFamily: {
				sans: ["Inter", "sans-serif"],
			},
		},
	},
	plugins: [],
};
