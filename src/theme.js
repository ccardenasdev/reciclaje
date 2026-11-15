import { createTheme } from '@mui/material/styles'

// Tema de Material UI con los colores de ReciclaConecta (verde reciclaje + verde neón).
const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#7CFF6B', contrastText: '#06210f' },
    secondary: { main: '#2ED3B7' },
    background: { default: '#061a12', paper: 'rgba(14, 46, 32, 0.72)' },
    text: { primary: '#EAFBEF', secondary: '#A6C9B4' },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: '"Space Grotesk", system-ui, sans-serif',
    h1: { fontFamily: '"Outfit", sans-serif', fontWeight: 900 },
    h2: { fontFamily: '"Outfit", sans-serif', fontWeight: 900 },
    h3: { fontFamily: '"Outfit", sans-serif', fontWeight: 800 },
    h4: { fontFamily: '"Outfit", sans-serif', fontWeight: 800 },
    h5: { fontFamily: '"Outfit", sans-serif', fontWeight: 800 },
    h6: { fontFamily: '"Outfit", sans-serif', fontWeight: 800 },
    // Quitamos los BOTONES EN MAYÚSCULAS que trae MUI por defecto.
    button: { textTransform: 'none', fontWeight: 700 },
  },
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiTextField: { defaultProps: { fullWidth: true } },
  },
})

export default theme
