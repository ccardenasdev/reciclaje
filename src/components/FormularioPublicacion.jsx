// components/FormularioPublicacion.jsx
// Formulario controlado que se reutiliza para Crear y para Editar.
import { useState } from 'react'
import Alert from '@mui/material/Alert'
import Autocomplete from '@mui/material/Autocomplete'
import Button from '@mui/material/Button'
import MenuItem from '@mui/material/MenuItem'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'

import { buscarTipo, calcularPrecio, formatoPesos } from '../utils/precio'
import { BARRIOS } from '../data/barrios'

const vacio = {
  tipo: '',
  titulo: '',
  cantidad: '',
  unidad: 'kg',
  barrio: '',
  vendedor: '',
  telefono: '',
  correo: '',
  foto: '',
}

export default function FormularioPublicacion({ inicial = vacio, precios, textoBoton, onGuardar, onCancelar, aviso }) {
  const [form, setForm] = useState({ ...vacio, ...inicial })
  const [errores, setErrores] = useState({})

  // Un solo manejador para todos los campos de texto.
  const cambiar = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  // Al elegir un aparato, la unidad pasa a "unidades".
  const cambiarTipo = (e) => {
    const tipo = e.target.value
    const info = buscarTipo(precios, tipo)
    const unidad = info?.categoria === 'aparato' ? 'unidades' : form.unidad === 'unidades' ? 'kg' : form.unidad
    setForm({ ...form, tipo, unidad })
  }

  // Leemos la foto como texto (dataURL) y la achicamos a máximo 1000 px en JPG,
  // porque una foto de celular (3-5 MB) pasaría el límite de 2 MB del backend.
  const cambiarFoto = (e) => {
    const archivo = e.target.files[0]
    if (!archivo) return
    const lector = new FileReader()
    lector.onload = () => {
      const imagen = new Image()
      imagen.onload = () => {
        const escala = Math.min(1, 1000 / Math.max(imagen.width, imagen.height))
        const lienzo = document.createElement('canvas')
        lienzo.width = Math.round(imagen.width * escala)
        lienzo.height = Math.round(imagen.height * escala)
        lienzo.getContext('2d').drawImage(imagen, 0, 0, lienzo.width, lienzo.height)
        setForm((actual) => ({ ...actual, foto: lienzo.toDataURL('image/jpeg', 0.7) }))
      }
      imagen.src = lector.result
    }
    lector.readAsDataURL(archivo)
  }

  const validar = () => {
    const nuevos = {}
    if (!form.tipo) nuevos.tipo = 'Elige el tipo de material'
    if (form.titulo.trim().length < 4) nuevos.titulo = 'Escribe un título de al menos 4 letras'
    if (!(Number(form.cantidad) > 0)) nuevos.cantidad = 'La cantidad debe ser mayor a 0'
    if (!form.barrio) nuevos.barrio = 'Elige tu barrio o municipio'
    if (!form.vendedor.trim()) nuevos.vendedor = 'Escribe tu nombre'
    if (!/^3\d{9}$/.test(form.telefono)) nuevos.telefono = 'Celular de 10 dígitos que empiece por 3'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo.trim())) nuevos.correo = 'Escribe un correo válido, ej: nombre@gmail.com'
    setErrores(nuevos)
    return Object.keys(nuevos).length === 0
  }

  const enviar = (e) => {
    e.preventDefault()
    if (!validar()) return
    onGuardar({ ...form, cantidad: Number(form.cantidad), titulo: form.titulo.trim(), correo: form.correo.trim() })
  }

  const info = buscarTipo(precios, form.tipo)
  const precio = form.tipo ? calcularPrecio(precios, form) : null

  // Si la publicación tiene un barrio que no está en la lista (datos viejos), lo agregamos para no perderlo.
  const opcionesBarrio = form.barrio && !BARRIOS.some((b) => b.barrio === form.barrio)
    ? [{ barrio: form.barrio, grupo: 'Otro' }, ...BARRIOS]
    : BARRIOS
  const barrioElegido = opcionesBarrio.find((b) => b.barrio === form.barrio) ?? null

  return (
    <form onSubmit={enviar} noValidate>
      <Stack spacing={2.5}>
        <TextField select label="Tipo de material" value={form.tipo} onChange={cambiarTipo}
          error={!!errores.tipo} helperText={errores.tipo}>
          {precios.map((p) => (
            <MenuItem key={p.tipo} value={p.tipo}>
              {p.icono} {p.tipo}
            </MenuItem>
          ))}
        </TextField>

        <TextField label="Título de la publicación" name="titulo" value={form.titulo} onChange={cambiar}
          placeholder="Ej: Cajas de cartón de mudanza" error={!!errores.titulo} helperText={errores.titulo} />

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ alignItems: { sm: 'flex-start' } }}>
          <TextField label="Cantidad aproximada" name="cantidad" type="number" value={form.cantidad}
            onChange={cambiar} error={!!errores.cantidad} helperText={errores.cantidad}
            slotProps={{ htmlInput: { min: 0, step: 'any' } }} />

          <ToggleButtonGroup exclusive color="primary" value={form.unidad}
            onChange={(e, valor) => valor && setForm({ ...form, unidad: valor })}
            sx={{ flexShrink: 0, height: 56 }}>
            <ToggleButton value="kg">Kilos</ToggleButton>
            <ToggleButton value="bolsas">Bolsas</ToggleButton>
            <ToggleButton value="unidades">Unidades</ToggleButton>
          </ToggleButtonGroup>
        </Stack>

        {/* Desplegable con buscador: barrios de Medellín agrupados por comuna + Valle de Aburrá */}
        <Autocomplete
          options={opcionesBarrio}
          groupBy={(opcion) => opcion.grupo}
          getOptionLabel={(opcion) => opcion.barrio}
          isOptionEqualToValue={(opcion, valor) => opcion.barrio === valor.barrio}
          value={barrioElegido}
          onChange={(e, opcion) => setForm({ ...form, barrio: opcion?.barrio ?? '' })}
          noOptionsText="No encontramos ese barrio"
          renderInput={(params) => (
            <TextField {...params} label="Barrio o municipio" placeholder="Escribe para buscar, ej: Robledo"
              error={!!errores.barrio} helperText={errores.barrio} />
          )}
        />

        {aviso}

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <TextField label="Tu nombre" name="vendedor" value={form.vendedor} onChange={cambiar}
            autoComplete="name" error={!!errores.vendedor} helperText={errores.vendedor} />
          <TextField label="Correo" name="correo" type="email" value={form.correo} onChange={cambiar}
            autoComplete="email" error={!!errores.correo} helperText={errores.correo} />
          <TextField label="Celular" name="telefono" value={form.telefono} onChange={cambiar}
            autoComplete="tel" error={!!errores.telefono} helperText={errores.telefono} />
        </Stack>

        <div className="subir-foto">
          {form.foto ? <img src={form.foto} alt="Vista previa" /> : <span>📷</span>}
          <Button variant="outlined" component="label">
            {form.foto ? 'Cambiar foto' : 'Subir foto'}
            <input hidden type="file" accept="image/*" onChange={cambiarFoto} />
          </Button>
          {form.foto && (
            <Button color="error" onClick={() => setForm({ ...form, foto: '' })}>Quitar</Button>
          )}
        </div>

        {/* Funcionalidad 2: precio estimado en vivo mientras el vendedor llena el formulario */}
        {form.tipo && (
          <div className="precio-vivo">
            {precio !== null ? (
              <>
                <span>Precio estimado según la tabla de referencia</span>
                <strong>{formatoPesos(precio)}</strong>
                {form.unidad === 'bolsas' && <small>Calculado con 3 kg por bolsa aprox.</small>}
              </>
            ) : (
              <span>Para este tipo no se calcula precio por kilo: los compradores te harán sus ofertas.</span>
            )}
          </div>
        )}

        {info?.categoria === 'especial' && (
          <Alert severity="warning">
            Este es un material especial o peligroso: solo compradores verificados con licencia podrán ofertar.
          </Alert>
        )}

        <Stack direction="row" spacing={2} sx={{ justifyContent: 'flex-end' }}>
          <Button onClick={onCancelar}>Cancelar</Button>
          <Button type="submit" variant="contained" className="boton-3d">
            {textoBoton}
          </Button>
        </Stack>
      </Stack>
    </form>
  )
}
