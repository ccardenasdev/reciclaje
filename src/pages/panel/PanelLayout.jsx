import { NavLink, Outlet, useNavigate } from 'react-router-dom'

import { useSesion } from '../../context/sesion'
import { useApi } from '../../hooks/useApi'

const enlaces = [
  { to: '/panel', texto: 'Resumen', icono: '📊', end: true },
  { to: '/panel/publicaciones', texto: 'Mis publicaciones', icono: '📦' },
  { to: '/panel/ofertas', texto: 'Ofertas recibidas', icono: '💬', aviso: true },
  { to: '/panel/documentos', texto: 'Mis documentos', icono: '📄' },
  { to: '/panel/perfil', texto: 'Mi perfil', icono: '👤' },
]

export default function PanelLayout() {
  const { cerrarSesion } = useSesion()
  const navigate = useNavigate()
  const resumen = useApi('/panel/resumen')
  const hayOfertas = resumen.datos?.ofertasNuevas > 0

  return (
    <div className="panel-layout">
      <aside className="panel-menu">
        {enlaces.map((e) => (
          <NavLink key={e.to} to={e.to} end={e.end} className="panel-enlace">
            <span>{e.icono}</span>
            {e.texto}
            {e.aviso && hayOfertas && <span className="punto-latido" aria-label="Hay ofertas nuevas" />}
          </NavLink>
        ))}
        <button type="button" className="panel-enlace panel-salir" onClick={() => { cerrarSesion(); navigate('/') }}>
          <span>🚪</span>
          Cerrar sesión
        </button>
      </aside>

      <div className="panel-contenido">
        <Outlet context={resumen} />
      </div>
    </div>
  )
}
