import { useState } from 'react'
import { Link as RouterLink, Navigate, useLocation, useNavigate } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'

import AvisoSinBackend from '../../components/AvisoSinBackend'
import { useSesion } from '../../context/sesion'

export default function Ingresar() {
  const { disponible, usuario, iniciarSesion } = useSesion()
  const navigate = useNavigate()
  const location = useLocation()
  const destino = location.state?.desde ?? '/panel'

  const [correo, setCorreo] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  if (!disponible) return <AvisoSinBackend />
  if (usuario) return <Navigate to={destino} replace />

  const enviar = async (e) => {
    e.preventDefault()
    if (!correo.trim() || !contrasena) return setError('Escribe tu correo y tu contraseña')
    setEnviando(true)
    try {
      await iniciarSesion(correo.trim(), contrasena)
      navigate(destino, { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section className="contenedor-form contenedor-cuenta">
      <h1 className="titulo-pagina">Ingresar</h1>
      <p className="subtitulo-pagina">Entra para publicar, ofertar y ver tus tratos.</p>

      <Paper className="panel-vidrio" sx={{ p: { xs: 2.5, sm: 4 } }}>
        <form onSubmit={enviar} noValidate>
          <Stack spacing={2.5}>
            <TextField label="Correo" type="email" autoComplete="email" value={correo}
              onChange={(e) => setCorreo(e.target.value)} />
            <TextField label="Contraseña" type="password" autoComplete="current-password" value={contrasena}
              onChange={(e) => setContrasena(e.target.value)} />
            {error && <Alert severity="error">{error}</Alert>}
            <Button type="submit" variant="contained" size="large" className="boton-3d" disabled={enviando}>
              {enviando ? 'Entrando...' : 'Ingresar'}
            </Button>
            <p className="cuenta-cambio">
              ¿No tienes cuenta?{' '}
              <RouterLink to="/registro" state={location.state}>Regístrate</RouterLink>
            </p>
          </Stack>
        </form>
      </Paper>
    </section>
  )
}
