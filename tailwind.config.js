/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./public/**/*.html"
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        lg: '2rem',
        xl: '4rem',
      },
    },
    extend: {
      colors: {
        brand: {
          50:  '#f7fbff',
          100: '#eef6ff',
          200: '#d6eaff',
          300: '#a8d1ff',
          400: '#6fb1ff',
          500: '#2f90ff',
          600: '#1f6fe6',
          700: '#1851b4',
          800: '#113783',
          900: '#0a2355',
        },
        muted: {
          DEFAULT: '#6b7280',
          1: '#9ca3af'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace']
      },
      boxShadow: {
        'soft-lg': '0 10px 30px rgba(2,6,23,0.08)',
      },
      borderRadius: {
        'xl-2': '1rem'
      },
      transitionProperty: {
        'height': 'height',
        'spacing': 'margin, padding'
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/line-clamp'),
    require('@tailwindcss/aspect-ratio'),
    function ({ addUtilities }) {
      addUtilities({
        '.text-shadow-sm': {
          textShadow: '0 1px 0 rgba(0,0,0,0.04)',
        },
        '.text-shadow-md': {
          textShadow: '0 2px 8px rgba(0,0,0,0.06)',
        },
      });
    }
  ],
  safelist: [
    /^bg-(brand|gray|red|green|blue)-(50|100|200|300|400|500|600|700|800|900)$/,
    /^text-(brand|gray|red|green|blue)-(50|100|200|300|400|500|600|700|800|900)$/
  ],
}
