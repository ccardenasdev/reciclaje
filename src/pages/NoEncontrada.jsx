import { Link as RouterLink } from 'react-router-dom'
import Button from '@mui/material/Button'

export default function NoEncontrada() {
  return (
    <section className="pagina-404">
      <p className="numero-404 texto-3d">404</p>
      <p>Esta página se fue al reciclaje. 🗑️</p>
      <Button variant="contained" className="boton-3d" component={RouterLink} to="/">
        Volver al inicio
      </Button>
    </section>
  )
}
