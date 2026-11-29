import { NavLink, Outlet, Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'

// El menú se escribe una sola vez para todas las páginas.
// NavLink agrega la clase "active" para resaltar la página actual (ver index.css).
const enlaces = [
  { to: '/', texto: 'Inicio', end: true },
  { to: '/publicaciones', texto: 'Publicaciones', end: true },
  { to: '/precios', texto: 'Precios' },
  { to: '/tareas', texto: 'Tareas' },
]

export default function Layout() {
  return (
    <Box className="app">
      {/* Fondo animado: manchas de luz y partículas flotando */}
      <div className="fondo" aria-hidden="true">
        <span className="mancha mancha-1" />
        <span className="mancha mancha-2" />
        <span className="mancha mancha-3" />
        <div className="cuadricula" />
      </div>

      <header className="barra">
        <RouterLink to="/" className="logo">
          <span className="logo-icono">♻</span>
          <span>
            Recicla<strong>Conecta</strong>
          </span>
        </RouterLink>

        <nav className="menu">
          {enlaces.map((enlace) => (
            <NavLink key={enlace.to} to={enlace.to} end={enlace.end} className="menu-link">
              {enlace.texto}
            </NavLink>
          ))}
        </nav>

        <Button
          variant="contained"
          component={RouterLink}
          to="/publicaciones/crear"
          className="boton-3d boton-pequeno"
        >
          + Publicar
        </Button>
      </header>

      <Container maxWidth="lg" sx={{ py: 5, position: 'relative' }}>
        {/* Aquí se dibuja la página que corresponde a la URL actual. */}
        <Outlet />
      </Container>

      <footer className="pie">
        ReciclaConecta · Medellín 2026 · Hecho con React, React Router y Material UI
      </footer>
    </Box>
  )
}
