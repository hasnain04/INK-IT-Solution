/**
 * Ink Tech Solution design tokens — warm AI palette.
 *
 * Token names are kept stable across the codebase; their values define the brand:
 *
 * ink        #100D0B  primary dark background
 * ink-2      #19130F  secondary dark background
 * ink-card   #211914  elevated card background
 * ink-line   #38291F  dark border
 *
 * electric   #F26A21  Primary Orange — main accent
 * electric-deep  #D94F16  Burnt Orange — depth, accents on light sections
 * electric-press #A83F24  Deep Terracotta — pressed / deepest tone
 * cyan       #F5A623  Saffron — secondary highlight (icons, active indicators)
 * amber      #FFB547  Warm Amber — gradient highlight only
 *
 * cloud      #FFF9F4  primary light text / warm light section background
 * cream      #F7EDE2  cream section background
 * mist       #BFB0A4  secondary light text
 * umber      #241811  primary dark text (on light sections)
 * graphite   #76665C  secondary dark text
 * haze       #EAD9C9  light border
 *
 * Contrast: white on Primary Orange is ~3:1, so filled orange buttons use dark
 * umber text (≈7:1) instead of white.
 */
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#100D0B',
          2: '#19130F',
          card: '#211914',
          line: '#38291F',
        },
        electric: {
          DEFAULT: '#F26A21',
          deep: '#D94F16',
          press: '#A83F24',
        },
        cyan: {
          DEFAULT: '#F5A623',
        },
        amber: {
          DEFAULT: '#FFB547',
        },
        cloud: '#FFF9F4',
        cream: '#F7EDE2',
        mist: '#BFB0A4',
        umber: '#241811',
        graphite: '#76665C',
        haze: '#EAD9C9',
        whatsapp: '#1FAF54',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.035em',
        eyebrow: '0.16em',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(242,106,33,0.35), 0 18px 50px -18px rgba(242,106,33,0.55)',
        'glow-soft': '0 0 0 1px rgba(242,106,33,0.45), 0 20px 50px -24px rgba(242,106,33,0.45)',
        panel: '0 30px 80px -30px rgba(0,0,0,0.75)',
      },
    },
  },
  plugins: [],
}
