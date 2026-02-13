'use client';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#2D6A4F',
      dark: '#1B4332',
      light: '#40916C',
    },
    secondary: {
      main: '#B7E4C7',
      dark: '#74C69D',
      light: '#D8F3DC',
    },
    background: {
      default: '#FAFAF5',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#212121',
      secondary: '#555555',
    },
  },
  typography: {
    fontFamily: '"Inter", "Helvetica", "Arial", sans-serif',
    h1: { fontFamily: '"Montserrat", "Helvetica", sans-serif', fontWeight: 700 },
    h2: { fontFamily: '"Montserrat", "Helvetica", sans-serif', fontWeight: 700 },
    h3: { fontFamily: '"Montserrat", "Helvetica", sans-serif', fontWeight: 600 },
    h4: { fontFamily: '"Montserrat", "Helvetica", sans-serif', fontWeight: 600 },
    h5: { fontFamily: '"Montserrat", "Helvetica", sans-serif', fontWeight: 600 },
    h6: { fontFamily: '"Montserrat", "Helvetica", sans-serif', fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: { borderRadius: 8 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 8, padding: '10px 24px', fontSize: '1rem' },
        containedPrimary: {
          backgroundColor: '#2D6A4F',
          '&:hover': { backgroundColor: '#1B4332' },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: 12, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' },
      },
    },
  },
});

export default theme;
