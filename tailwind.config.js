/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./*.html"],
    theme: {
        extend: {
            spacing: {
                mt_100: '100px', // هذا يربط mt-custom بـ 100px
            },
        },
    },
    plugins: [],
};