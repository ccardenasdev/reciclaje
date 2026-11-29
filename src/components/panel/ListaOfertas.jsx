import { Link as RouterLink } from 'react-router-dom'

import { formatoPesos } from '../../utils/precio'

export default function ListaOfertas({ publicaciones, limite }) {
  const ofertas = publicaciones
    .filter((p) => p.estado === 'disponible')
    .flatMap((p) => p.ofertas.map((o) => ({ ...o, publicacion: p })))
    .sort((a, b) => b.id - a.id || b.precio - a.precio)
  const mejorPrecio = Math.max(0, ...ofertas.filter((o) => o.publicacion.modalidad !== 'recoleccion').map((o) => o.precio))
  const filas = limite ? ofertas.slice(0, limite) : ofertas

  if (filas.length === 0) return <p className="texto-suave">Aún no hay ofertas en tus publicaciones disponibles.</p>

  return (
    <div className="lista-ofertas">
      {filas.map((o) => {
        const mejor = o.precio === mejorPrecio && mejorPrecio > 0
        return (
          <RouterLink key={`${o.publicacion.id}-${o.id}`} to={`/publicaciones/${o.publicacion.id}`}
            className={`oferta oferta-enlace ${mejor ? 'oferta-mejor' : ''}`}>
            {mejor && <span className="cinta">Mejor oferta</span>}
            <div className="oferta-info">
              <strong>{o.comprador}</strong>
              <span>{o.publicacion.titulo}{o.verificado && ' · ✅ Verificado'}</span>
            </div>
            <div className="oferta-precio">
              {o.publicacion.modalidad === 'recoleccion' ? 'Recolección' : formatoPesos(o.precio)}
            </div>
          </RouterLink>
        )
      })}
    </div>
  )
}
