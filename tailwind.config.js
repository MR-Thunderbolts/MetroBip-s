/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Montserrat', 'sans-serif'],
            },
            colors: {
                metro: {
                    red: '#EA2A33',
                    darkRed: '#B71C1C',
                    bg: '#F5F5F5',
                }
            }
        },
    },
    plugins: [],
}
