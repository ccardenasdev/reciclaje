import { Navigate, Outlet, useLocation } from 'react-router-dom'
import Alert from '@mui/material/Alert'

import AvisoSinBackend from './AvisoSinBackend'
import EstadoCarga from './EstadoCarga'
import { useSesion } from '../context/sesion'
import { esAdmin } from '../utils/api'

export default function RutaProtegida({ soloAdmin = false }) {
  const { disponible, usuario, cargando } = useSesion()
  const location = useLocation()

  if (!disponible) return <AvisoSinBackend />
  if (cargando) return <EstadoCarga cargando />
  if (!usuario) return <Navigate to="/ingresar" replace state={{ desde: location.pathname + location.search }} />
  if (soloAdmin && !esAdmin(usuario)) return <Alert severity="error">Esta sección es solo para administradores.</Alert>

  return <Outlet />
}
