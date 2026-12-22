/** @type {import('tailwindcss').Config} */
const config = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas:        '#F7F6F2',
        surface:       '#FFFFFF',
        subtle:        '#ECEAE3',
        line:          '#E2DFD7',
        'line-strong': '#C7C3B8',
        ink:           '#141413',
        'ink-secondary': '#3C3C39',
        'ink-muted':   '#52524E',
        accent:        '#1E40AF',
        'accent-soft': '#EDF1FA',
        'accent-hover':'#1E3A8A',
        'tint-autosecure': '#E4EEF8',
        'tint-chronicle':  '#F0EBFA',
        'tint-shadowcore': '#E4E2EC',
        'tint-luxora':     '#F5EFE1',
        'tint-valorant':   '#F4E6E5',
      },
      fontFamily: {
        display: ['var(--font-display)', 'var(--font-body)', 'system-ui', 'sans-serif'],
        sans:    ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono:    ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        device: '0 18px 40px -16px rgba(20, 20, 19, 0.34)',
        plate:  '0 12px 32px -18px rgba(20, 20, 19, 0.16)',
      },
    },
  },
  plugins: [],
};

export default config;
