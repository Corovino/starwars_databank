
import { createTheme } from '@mui/material/styles';


const starWarsTheme = createTheme({
  palette: {
    primary: {
      main: '#FFE81F',
      light: '#FFF59D',
      dark: '#FBC02D',
    },
    secondary: {
      main: '#000000',
      light: '#424242',
    },
    background: {
      default: '#000000',
      paper: '#1A1A1A',
    },
    text: {
      primary: '#FFFFFF',
      secondary: '#FFE81F',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Arial", sans-serif',
    h1: {
      fontSize: '4rem',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.3em',
    },
  },
  
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
});

export default starWarsTheme;