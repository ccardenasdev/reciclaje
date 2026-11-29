import Paper from '@mui/material/Paper'

import ListaOfertas from '../../components/panel/ListaOfertas'
import { useSesion } from '../../context/sesion'
import { esDueno } from '../../utils/api'

export default function Ofertas({ publicaciones }) {
  const { usuario } = useSesion()
  const mias = publicaciones.filter((p) => p.activo && esDueno(p, usuario))

  return (
    <section>
      <h1 className="titulo-pagina">Ofertas recibidas</h1>
      <p className="subtitulo-pagina">Toca una oferta para abrir la publicación y elegirla.</p>
      <Paper className="panel-vidrio panel-bloque">
        <ListaOfertas publicaciones={mias} />
      </Paper>
    </section>
  )
}
