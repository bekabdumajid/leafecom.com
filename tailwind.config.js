/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{vue,js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'instagram': '#E1306C',
                'facebook': '#1877F2',
                'twitter': '#1DA1F2',
                'youtube': '#FF0000',
                'tiktok': '#FE2C55',
                'linkedin': '#0077B5',
                'whatsapp': '#25D366',
                'telegram': '#0088CC'
            },
            fontFamily: {
                outfit: ['Outfit', 'sans-serif'],
                poppins: ['Poppins', 'sans-serif'],
                serif: ['Georgia', 'Times New Roman', 'serif'],
                mono: ['Menlo', 'Monaco', 'Consolas', 'Liberation Mono', 'monospace']
            }

        },
    },
    plugins: [],
}
