import { useState } from 'react'
import { Link as RouterLink, Navigate, useLocation, useNavigate } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Autocomplete from '@mui/material/Autocomplete'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import FormGroup from '@mui/material/FormGroup'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'

import AvisoSinBackend from '../../components/AvisoSinBackend'
import { useSesion } from '../../context/sesion'
import { BARRIOS } from '../../data/barrios'

const vacio = {
  nombre: '',
  correo: '',
  contrasena: '',
  telefono: '',
  barrio: '',
  tipoPersona: 'natural',
  razonSocial: '',
  nit: '',
  vender: true,
  comprar: true,
}

export default function Registro() {
  const { disponible, usuario, registrarse } = useSesion()
  const navigate = useNavigate()
  const location = useLocation()
  const destino = location.state?.desde ?? '/panel'

  const [form, setForm] = useState(vacio)
  const [errores, setErrores] = useState({})
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  if (!disponible) return <AvisoSinBackend />
  if (usuario) return <Navigate to={destino} replace />

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const esEmpresa = form.tipoPersona === 'empresa'

  const validar = () => {
    const nuevos = {}
    if (form.nombre.trim().length < 2) nuevos.nombre = 'Escribe tu nombre'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo.trim())) nuevos.correo = 'Escribe un correo válido'
    if (form.contrasena.length < 8) nuevos.contrasena = 'Mínimo 8 caracteres'
    if (!/^3\d{9}$/.test(form.telefono)) nuevos.telefono = 'Celular de 10 dígitos que empiece por 3'
    if (!form.vender && !form.comprar) nuevos.roles = 'Elige al menos una opción'
    if (esEmpresa && !form.razonSocial.trim()) nuevos.razonSocial = 'Escribe la razón social'
    if (esEmpresa && !form.nit.trim()) nuevos.nit = 'Escribe el NIT'
    setErrores(nuevos)
    return Object.keys(nuevos).length === 0
  }

  const enviar = async (e) => {
    e.preventDefault()
    if (!validar()) return
    const roles = [form.vender && 'vendedor', form.comprar && 'comprador'].filter(Boolean)
    setEnviando(true)
    try {
      await registrarse({
        nombre: form.nombre.trim(),
        correo: form.correo.trim(),
        contrasena: form.contrasena,
        telefono: form.telefono,
        barrio: form.barrio,
        tipoPersona: form.tipoPersona,
        razonSocial: esEmpresa ? form.razonSocial.trim() : '',
        nit: esEmpresa ? form.nit.trim() : '',
        roles,
      })
      navigate(destino, { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section className="contenedor-form contenedor-cuenta">
      <h1 className="titulo-pagina">Crear cuenta</h1>
      <p className="subtitulo-pagina">Gratis. Tus datos de contacto solo los ve quien cierra un trato contigo.</p>

      <Paper className="panel-vidrio" sx={{ p: { xs: 2.5, sm: 4 } }}>
        <form onSubmit={enviar} noValidate>
          <Stack spacing={2.5}>
            <div>
              <FormGroup row>
                <FormControlLabel label="Quiero vender" control={
                  <Checkbox checked={form.vender} onChange={(e) => setForm({ ...form, vender: e.target.checked })} />} />
                <FormControlLabel label="Quiero comprar" control={
                  <Checkbox checked={form.comprar} onChange={(e) => setForm({ ...form, comprar: e.target.checked })} />} />
              </FormGroup>
              {errores.roles && <Alert severity="warning">{errores.roles}</Alert>}
            </div>

            <ToggleButtonGroup exclusive fullWidth color="primary" value={form.tipoPersona}
              onChange={(e, valor) => valor && setForm({ ...form, tipoPersona: valor })}>
              <ToggleButton value="natural">Persona natural</ToggleButton>
              <ToggleButton value="empresa">Empresa</ToggleButton>
            </ToggleButtonGroup>

            <TextField label={esEmpresa ? 'Nombre de quien maneja la cuenta' : 'Nombre completo'} name="nombre"
              autoComplete="name" value={form.nombre} onChange={cambiar}
              error={!!errores.nombre} helperText={errores.nombre} />

            {esEmpresa && (
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <TextField label="Razón social" name="razonSocial" value={form.razonSocial} onChange={cambiar}
                  error={!!errores.razonSocial} helperText={errores.razonSocial} />
                <TextField label="NIT" name="nit" value={form.nit} onChange={cambiar}
                  error={!!errores.nit} helperText={errores.nit} />
              </Stack>
            )}

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField label="Correo" name="correo" type="email" autoComplete="email" value={form.correo}
                onChange={cambiar} error={!!errores.correo} helperText={errores.correo} />
              <TextField label="Celular" name="telefono" autoComplete="tel" value={form.telefono}
                onChange={cambiar} error={!!errores.telefono} helperText={errores.telefono} />
            </Stack>

            <Autocomplete
              options={BARRIOS}
              groupBy={(o) => o.grupo}
              getOptionLabel={(o) => o.barrio}
              isOptionEqualToValue={(o, v) => o.barrio === v.barrio}
              value={BARRIOS.find((b) => b.barrio === form.barrio) ?? null}
              onChange={(e, o) => setForm({ ...form, barrio: o?.barrio ?? '' })}
              renderInput={(params) => <TextField {...params} label="Barrio o municipio (opcional)" />}
            />

            <TextField label="Contraseña" name="contrasena" type="password" autoComplete="new-password"
              value={form.contrasena} onChange={cambiar}
              error={!!errores.contrasena} helperText={errores.contrasena ?? 'Mínimo 8 caracteres'} />

            {error && <Alert severity="error">{error}</Alert>}
            <Button type="submit" variant="contained" size="large" className="boton-3d" disabled={enviando}>
              {enviando ? 'Creando cuenta...' : 'Crear cuenta'}
            </Button>
            <p className="cuenta-cambio">
              ¿Ya tienes cuenta? <RouterLink to="/ingresar" state={location.state}>Ingresa</RouterLink>
            </p>
          </Stack>
        </form>
      </Paper>
    </section>
  )
}
