/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        stadiumBlack: '#07110C',
        pavilionGreen: '#17271C',
        electricLime: '#C0FF75',
        scorecardIvory: '#E9E8DC',
        borderGreen: '#27352C',
        mutedSage: '#9AA89B',
        cardGreen: '#101A14',
        // Compatibility aliases used by the existing sections during Phase 1.
        lightHover: '#27352C',
        darkHover: '#17271C',
        darkTheme: '#07110C',
      },
      fontFamily: {
        display: ['var(--font-space-grotesk)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
        // Preserve the old utility names until the existing sections are refactored.
        Outfit: ['var(--font-inter)', 'sans-serif'],
        Ovo: ['var(--font-inter)', 'sans-serif'],
      },
      boxShadow: {
        'black' : '4px 4px 0 #000',
        'white' : '4px 4px 0 #fff',
      },
      gridTemplateColumns: {
        'auto' : 'repeat(auto-fit, minmax(200px, 1fr))'
      }
    },
  },
  darkMode: 'class',
  plugins: [],
};
