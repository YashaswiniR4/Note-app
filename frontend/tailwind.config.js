/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#4f46e5', // indigo-600
                    dark: '#4338ca', // indigo-700
                },
                dark: {
                    DEFAULT: '#0f172a', // slate-900
                    light: '#1e293b', // slate-800
                    lighter: '#334155', // slate-700
                }
            }
        },
    },
    plugins: [],
}
