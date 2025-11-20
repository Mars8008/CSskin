import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  mode: 'jit',
  jit: true,
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      colors: {
        // Энд нэмж болох өөр өнгүүд
        'gray-100': '#F7F7F7',
        'gray-200': '#E1E1E1',
        'gray-300': '#BFBFBF',
        'gray-400': '#A1A1A1',
        'gray-500': '#808080',
        'gray-600': '#666666',
        'gray-700': '#4C4C4C',
        'gray-800': '#333333',
        'gray-900': '#1A1A1A',

        'blue-100': '#A0C4FF',
        'blue-200': '#76A9FF',
        'blue-300': '#4F91FF',
        'blue-400': '#2B75FF',
        'blue-500': '#1A61FF',
        'blue-600': '#144FCA',
        'blue-700': '#0F3C96',
        'blue-800': '#0A2A61',
        'blue-900': '#061640',
      },
    },
    container: {
      padding: {
        DEFAULT: '16px',
      },
    },
    colors: {
      transparent: 'transparent',
      'green': '#D2EF9A',
      'black': '#1F1F1F',
      'secondary': '#696C70',
      'secondary2': '#A0A0A0',
      'white': '#ffffff',
      'surface': '#F7F7F7',
      'red': '#DB4444',
      'purple': '#8684D4',
      'success': '#3DAB25',
      'yellow': '#ECB018',
      'pink': '#F4407D',
      'line': '#E9E9E9',
      'outline': 'rgba(0, 0, 0, 0.15)',
      'surface2': 'rgba(255, 255, 255, 0.2)',
      'surface1': 'rgba(255, 255, 255, 0.1)',
    },
  },
  plugins: [],
}

export default config
