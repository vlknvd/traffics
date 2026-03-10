const config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      screens: {
        xs: '375px',
        md: '768px',
        lg: '1024px',
      },
      colors: {
        header: '#1D5B43',
        time: '#FFBB00',
        timeLess: '#FF4E4E',
        main: '#232829',
        accent: '#fdb056',
        cardBg: '#313637',
        oldPrice: '#919191',
        discount: '#fd5656',
        border: '#484d4e',
        attention: '#2d3233',
        checkbox: '#606566',
        warranty: '#81fe95',
      },
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
        raleway: ['Raleway', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

module.exports = config;
