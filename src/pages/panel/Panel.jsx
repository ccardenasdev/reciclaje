import { Link as RouterLink } from 'react-router-dom'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'

import { useSesion } from '../../context/sesion'
import { esDueno } from '../../utils/api'

export default function Panel({ publicaciones }) {
  const { usuario } = useSesion()
  const mias = publicaciones.filter((p) => p.activo && esDueno(p, usuario))

  return (
    <section>
      <h1 className="titulo-pagina">Hola, {usuario.nombre.split(' ')[0]}</h1>
      <p className="subtitulo-pagina">Tienes {mias.length} publicaciones activas.</p>
      <Paper className="panel-vidrio" sx={{ p: 3 }}>
        <Button variant="contained" className="boton-3d" component={RouterLink} to="/publicaciones/crear">
          + Nueva publicación
        </Button>
      </Paper>
    </section>
  )
}
