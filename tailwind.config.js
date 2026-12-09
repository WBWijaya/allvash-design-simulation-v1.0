/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cleanroom: '#F4F4F2',
        carbon: '#141414',
        pureblack: '#000000',
        slateMetal: '#6E6E6E',
        silverMetal: '#A6A6A6',
        siliconGray: '#D9D9D7',
        surfaceSubtle: '#E9E9E6',
        carbonBorder: '#2A2A2A',
        carbonCard: '#1C1C1C',
        statusActive: '#16A34A',
        statusWarn: '#D97706',
        statusCritical: '#DC2626',
      },
      fontFamily: {
        display: ['Poppins', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        studio: '1360px',
      },
      borderRadius: {
        bento: '16px',
        subcard: '8px',
        die: '4px',
      },
    },
  },
  plugins: [],
};
