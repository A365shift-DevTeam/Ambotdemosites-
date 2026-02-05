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
                // AMBOT brand colors
                'ambot-green': '#7ED957',
                'ambot-blue': '#2EC5FF',
                'deep-tech-dark': '#0B1220',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Space Grotesk', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
