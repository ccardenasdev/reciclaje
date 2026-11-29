import { Link as RouterLink } from 'react-router-dom'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'

import TablaMisPublicaciones from '../../components/panel/TablaMisPublicaciones'
import { useSesion } from '../../context/sesion'
import { esDueno } from '../../utils/api'

export default function MisPublicaciones({ publicaciones }) {
  const { usuario } = useSesion()
  const mias = publicaciones.filter((p) => p.activo && esDueno(p, usuario))

  return (
    <section>
      <div className="encabezado-pagina">
        <h1 className="titulo-pagina">Mis publicaciones</h1>
        <Button variant="contained" className="boton-3d" component={RouterLink} to="/publicaciones/crear">
          + Nueva publicación
        </Button>
      </div>
      <Paper className="panel-vidrio panel-bloque">
        <TablaMisPublicaciones publicaciones={mias} />
      </Paper>
    </section>
  )
}
