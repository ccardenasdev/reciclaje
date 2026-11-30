import { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Autocomplete from '@mui/material/Autocomplete'
import Button from '@mui/material/Button'
import MenuItem from '@mui/material/MenuItem'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'

import HojaPreparacion from './HojaPreparacion'
import SelectorPrecio from './SelectorPrecio'
import { BARRIOS } from '../data/barrios'
import { faltaParaVender, NOMBRE_PERMISO } from '../utils/permisos'
import { buscarTipo, calcularMinimo, calcularPrecio, formatoPesos, redondearCien } from '../utils/precio'

const vacio = {
  tipo: '',
  titulo: '',
  cantidad: '',
  unidad: 'kg',
  barrio: '',
  foto: '',
  precioPedido: '',
}

export default function FormularioPublicacion({ inicial = vacio, precios, usuario, textoBoton, onGuardar, onCancelar, aviso }) {
  const [form, setForm] = useState({ ...vacio, ...inicial, precioPedido: inicial.precioPedido ? String(inicial.precioPedido) : '' })
  const [errores, setErrores] = useState({})

  const cambiar = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  const cambiarTipo = (e) => {
    const tipo = e.target.value
    const info = buscarTipo(precios, tipo)
    const unidad = ['unidades', 'litros'].includes(info?.unidad)
      ? info.unidad
      : ['unidades', 'litros'].includes(form.unidad) ? 'kg' : form.unidad
    setForm({ ...form, tipo, unidad })
  }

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
    if (minimo > 0 && Number(precioPedido) < minimo) nuevos.precioPedido = `Tu precio no puede ser menor a ${formatoPesos(minimo)}`
    setErrores(nuevos)
    return Object.keys(nuevos).length === 0
  }

  const enviar = (e) => {
    e.preventDefault()
    if (!validar()) return
    const { tipo, titulo, cantidad, unidad, barrio, foto } = form
    onGuardar({ tipo, titulo: titulo.trim(), cantidad: Number(cantidad), unidad, barrio, foto, precioPedido: recoleccion ? 0 : Number(precioPedido) || 0 })
  }

  const info = buscarTipo(precios, form.tipo)
  const faltaVender = form.tipo ? faltaParaVender(precios, usuario, form.tipo) : null
  const precio = form.tipo ? calcularPrecio(precios, form) : null
  const minimo = form.tipo ? calcularMinimo(precios, form) : 0
  const recoleccion = info?.nivelPermiso === 'recoleccion'
  // Mientras el vendedor no toque su precio, sigue al recomendado (como en las apps de transporte).
  const precioPedido = form.precioPedido !== '' ? form.precioPedido : precio ? String(precio) : ''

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
            {info?.unidad === 'litros' ? (
              <ToggleButton value="litros">Litros</ToggleButton>
            ) : (
              [
                <ToggleButton key="kg" value="kg">Kilos</ToggleButton>,
                <ToggleButton key="bolsas" value="bolsas">Bolsas</ToggleButton>,
                <ToggleButton key="unidades" value="unidades">Unidades</ToggleButton>,
              ]
            )}
          </ToggleButtonGroup>
        </Stack>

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

        {form.tipo && (recoleccion ? (
          <div className="precio-vivo">
            <span>Solicitud de recolección: no hay precio por kilo. Un gestor autorizado la acepta y propone la fecha.</span>
          </div>
        ) : precio ? (
          <div className="precio-vivo">
            <span>Precio estimado según la tabla de referencia</span>
            <strong>{formatoPesos(precio)}</strong>
            {form.unidad === 'bolsas' && <small>Calculado con 3 kg por bolsa aprox.</small>}
            <SelectorPrecio etiqueta="¿Cuánto pides?" valor={precioPedido} recomendado={precio} minimo={minimo}
              error={errores.precioPedido} onCambiar={(valor) => setForm({ ...form, precioPedido: valor })}
              sugerencias={[
                { texto: 'Mínimo', valor: minimo },
                { texto: 'Recomendado', valor: precio },
                { texto: '+15 %', valor: redondearCien(precio * 1.15) },
              ]} />
          </div>
        ) : (
          <div className="precio-vivo">
            <span>Para este tipo no se calcula precio por kilo: los compradores te harán sus ofertas.</span>
            <SelectorPrecio etiqueta="¿Cuánto pides? (opcional)" valor={precioPedido}
              onCambiar={(valor) => setForm({ ...form, precioPedido: valor })} />
          </div>
        ))}

        {info?.nivelPermiso && info.nivelPermiso !== 'libre' && (
          <Alert severity={info.nivelPermiso === 'recoleccion' ? 'error' : 'warning'}>
            {info.nivelPermiso === 'recoleccion'
              ? `Esto no se vende: se entrega seguro. Solo lo recoge quien tenga ${NOMBRE_PERMISO[info.permisoCompra]}.`
              : `Solo pueden comprarlo usuarios con ${NOMBRE_PERMISO[info.permisoCompra]} aprobado.`}
            {info.permisoVentaEmpresa && ` Si publicas como empresa necesitas ${NOMBRE_PERMISO[info.permisoVentaEmpresa]}.`}
          </Alert>
        )}

        {faltaVender && (
          <Alert severity="error" action={
            <Button color="inherit" size="small" component={RouterLink} to="/panel/documentos">Subir documento</Button>
          }>
            Te falta: {NOMBRE_PERMISO[faltaVender]} aprobado.
          </Alert>
        )}

        {form.tipo && <HojaPreparacion tipo={form.tipo} />}

        <Stack direction="row" spacing={2} sx={{ justifyContent: 'flex-end' }}>
          <Button onClick={onCancelar}>Cancelar</Button>
          <Button type="submit" variant="contained" className="boton-3d" disabled={Boolean(faltaVender)}>
            {textoBoton}
          </Button>
        </Stack>
      </Stack>
    </form>
  )
}
