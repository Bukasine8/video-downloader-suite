/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#FF0000", // YouTube Red
          container: "#282828", // YouTube Dark Grey
          foreground: "#ffffff",
        },
        secondary: {
          DEFAULT: "#606060",
          container: "#f1f1f1",
          foreground: "#ffffff",
        },
        tertiary: {
          DEFAULT: "#065fd4", // YouTube Link Blue
          container: "#def1ff",
          foreground: "#ffffff",
        },
        surface: {
          DEFAULT: "#ffffff",
          container: {
            lowest: "#ffffff",
            low: "#f9f9f9",
            DEFAULT: "#f2f2f2",
            high: "#ebebeb",
            highest: "#e5e5e5",
          },
          variant: "#606060",
        },
        on: {
          surface: "#0f0f0f",
          "surface-variant": "#606060",
          background: "#0f0f0f",
          primary: "#ffffff",
        },
        background: "#ffffff",
        outline: {
          DEFAULT: "#cccccc",
          variant: "#ff0000",
        },
      },
      spacing: {
        'stack-sm': '12px',
        'stack-md': '24px',
        'stack-lg': '48px',
        'gutter': '16px',
        'card-padding': '24px',
      },
      borderRadius: {
        'lg': '0.5rem',
        'xl': '0.75rem',
      },
    },
  },
  plugins: [],
};
