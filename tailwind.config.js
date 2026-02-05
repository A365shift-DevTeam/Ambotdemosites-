/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'sony-blue': '#0050FF',
                'sony-cyan': '#00D6FF',
                'mustang-blue-heritage': '#002F6C',
                'mustang-blue-electric': '#005DFF',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
