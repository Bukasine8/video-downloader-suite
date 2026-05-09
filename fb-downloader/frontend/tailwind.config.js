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
          DEFAULT: "#0058bc",
          container: "#0070eb",
          foreground: "#ffffff",
        },
        secondary: {
          DEFAULT: "#5b5f66",
          container: "#dfe2eb",
          foreground: "#ffffff",
        },
        tertiary: {
          DEFAULT: "#9a4100",
          container: "#c15300",
          foreground: "#ffffff",
        },
        surface: {
          DEFAULT: "#f9f9ff",
          container: {
            lowest: "#ffffff",
            low: "#f2f3fe",
            DEFAULT: "#ecedf8",
            high: "#e6e8f2",
            highest: "#e0e2ec",
          },
          variant: "#e0e2ec",
        },
        on: {
          surface: "#181c23",
          "surface-variant": "#414754",
          background: "#181c23",
          primary: "#ffffff",
        },
        background: "#f9f9ff",
        outline: {
          DEFAULT: "#727785",
          variant: "#c163d6",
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
