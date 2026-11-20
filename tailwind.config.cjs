module.exports = {
  content: ['./index.html', './assets/js/**/*.js'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          950: '#131136',
          900: '#1E1B4B',
          800: '#272363',
          700: '#3730A3',
          600: '#4F46E5',
          500: '#6366F1',
          200: '#C7D2FE',
          100: '#E0E7FF',
          50: '#EEF2FF',
        },
        accent: {
          500: '#F59E0B',
          100: '#FEF3C7',
        },
      },
      boxShadow: {
        '2xs': '0 1px rgb(0 0 0 / 0.05)',
        xs: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        card: '0 2px 12px -2px rgba(30, 27, 75, 0.04), 0 1px 3px 0 rgba(30, 27, 75, 0.02)',
        'card-hover': '0 10px 24px -6px rgba(30, 27, 75, 0.08), 0 4px 10px -2px rgba(30, 27, 75, 0.04)',
      },
      blur: { xs: '4px' },
      opacity: { 12: '0.12', 15: '0.15', 45: '0.45', 85: '0.85' },
    },
  },
};
