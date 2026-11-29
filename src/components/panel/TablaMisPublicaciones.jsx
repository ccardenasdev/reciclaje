import { Link as RouterLink } from 'react-router-dom'
import Chip from '@mui/material/Chip'

import { textoCantidad } from '../../utils/precio'

const ESTADO = {
  disponible: { texto: 'Disponible', color: 'success' },
  vendido: { texto: 'Trato cerrado', color: 'secondary' },
}

export default function TablaMisPublicaciones({ publicaciones, limite }) {
  const filas = limite ? publicaciones.slice(0, limite) : publicaciones
  if (filas.length === 0) return <p className="texto-suave">Todavía no tienes publicaciones.</p>

  return (
    <div className="tabla-panel">
      {filas.map((p) => (
        <RouterLink key={p.id} to={`/publicaciones/${p.id}`} className="tabla-panel-fila">
          <span className="tabla-panel-titulo">{p.titulo}</span>
          <span className="texto-suave">{p.tipo} · {textoCantidad(p.cantidad, p.unidad)}</span>
          <span className="texto-suave">{p.ofertas.length} ofertas</span>
          <Chip size="small" label={ESTADO[p.estado]?.texto ?? p.estado} color={ESTADO[p.estado]?.color ?? 'default'} />
        </RouterLink>
      ))}
    </div>
  )
}
