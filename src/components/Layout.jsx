import { useState } from 'react'
import { NavLink, Outlet, Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Divider from '@mui/material/Divider'
import ListItemText from '@mui/material/ListItemText'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'

import { useSesion } from '../context/sesion'
import { esAdmin } from '../utils/api'

const enlaces = [
  { to: '/', texto: 'Inicio', end: true },
  { to: '/publicaciones', texto: 'Publicaciones', end: true },
  { to: '/precios', texto: 'Precios' },
  { to: '/tareas', texto: 'Tareas' },
]

const iniciales = (nombre = '') =>
  nombre
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('')

export default function Layout() {
  const { disponible, usuario, cargando, cerrarSesion } = useSesion()
  const [ancla, setAncla] = useState(null)
  const navigate = useNavigate()
  const location = useLocation()

  const ir = (ruta) => {
    setAncla(null)
    navigate(ruta)
  }

  const salir = () => {
    setAncla(null)
    cerrarSesion()
    navigate('/')
  }

  return (
    <Box className="app">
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

        <div className="barra-acciones">
          <Button variant="contained" component={RouterLink} to="/publicaciones/crear" className="boton-3d boton-pequeno">
            + Publicar
          </Button>

          {disponible && !usuario && !cargando && (
            <>
              <Button component={RouterLink} to="/ingresar" state={{ desde: location.pathname }} className="boton-pequeno">
                Ingresar
              </Button>
              <Button variant="outlined" component={RouterLink} to="/registro" className="boton-pequeno">
                Registrarse
              </Button>
            </>
          )}

          {usuario && (
            <>
              <button type="button" className="avatar-boton" onClick={(e) => setAncla(e.currentTarget)}
                aria-label="Abrir menú de la cuenta">
                <Avatar className="avatar-neon">{iniciales(usuario.nombre)}</Avatar>
                <span className="avatar-nombre">{usuario.nombre.split(' ')[0]}</span>
              </button>
              <Menu anchorEl={ancla} open={Boolean(ancla)} onClose={() => setAncla(null)}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}>
                <MenuItem disabled>
                  <ListItemText primary={usuario.nombre} secondary={usuario.correo} />
                </MenuItem>
                <Divider />
                <MenuItem onClick={() => ir('/panel')}>Mi panel</MenuItem>
                <MenuItem onClick={() => ir('/panel/documentos')}>Mis documentos</MenuItem>
                {esAdmin(usuario) && <MenuItem onClick={() => ir('/admin/verificacion')}>Panel admin</MenuItem>}
                <Divider />
                <MenuItem onClick={salir}>Cerrar sesión</MenuItem>
              </Menu>
            </>
          )}
        </div>
      </header>

      <Container maxWidth="lg" sx={{ py: 5, position: 'relative' }}>
        <div key={location.pathname} className="transicion-pagina">
          <Outlet />
        </div>
      </Container>

      <footer className="pie">
        <p>ReciclaConecta · Medellín 2026 · Hecho con React, React Router y Material UI</p>
        <p className="pie-aviso">
          Información de referencia para el proyecto, no es asesoría legal. <RouterLink to="/reglas">Ver reglas</RouterLink>
        </p>
      </footer>
    </Box>
  )
}
