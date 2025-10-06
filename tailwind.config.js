/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'primary-0': '#2A1F00',
                'primary-10': '#4F3D00',
                'primary-20': '#785E00',
                'primary-25': '#906E3E',
                'primary-30': '#A38000',
                'primary-40': '#D0A500',
                'primary-50': '#FFCB05',
                'primary-90': '#FFEFD4',
            },
            fontFamily: {
                irancell: ['irancell-font', 'sans-serif'],
            },
        },
    },
    plugins: [],
};