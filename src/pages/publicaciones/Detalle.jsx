// pages/publicaciones/Detalle.jsx
// Funcionalidad 3: el vendedor ve las ofertas, elige la mejor y ve los datos para coordinar.
import { useState } from 'react'
import { Link as RouterLink, useParams } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import Chip from '@mui/material/Chip'
import FormControlLabel from '@mui/material/FormControlLabel'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'

import EstadoCarga from '../../components/EstadoCarga'
import NoEncontrada from '../NoEncontrada'
import { buscarTipo, calcularPrecio, formatoPesos, mejorOferta, textoCantidad } from '../../utils/precio'

const ofertaVacia = { comprador: '', precio: '', recoge: true, verificado: false }

export default function Detalle({ items, precios, cargando, onActualizar }) {
  const { id } = useParams()
  const [oferta, setOferta] = useState(ofertaVacia)
  const [error, setError] = useState('')

  if (cargando) return <EstadoCarga cargando />

  const publicacion = items.find((p) => p.id === id)
  if (!publicacion || !publicacion.activo) return <NoEncontrada />

  const info = buscarTipo(precios, publicacion.tipo)
  const precio = calcularPrecio(precios, publicacion)
  const esEspecial = info?.categoria === 'especial'
  const vendido = publicacion.estado === 'vendido'
  const mejor = mejorOferta(publicacion.ofertas)
  // Ordenamos las ofertas de mayor a menor precio (sin cambiar el arreglo original).
  const ordenadas = [...publicacion.ofertas].sort((a, b) => b.precio - a.precio)

  // Si el backend responde con error, lo mostramos en la alerta del formulario.
  const guardar = (datos) => onActualizar(publicacion.id, datos).catch((e) => setError(e.message))

  const agregarOferta = async (e) => {
    e.preventDefault()
    if (!oferta.comprador.trim()) return setError('Escribe el nombre del comprador')
    if (!(Number(oferta.precio) > 0)) return setError('El precio debe ser mayor a 0')
    if (esEspecial && !oferta.verificado)
      return setError('Este material es especial: solo pueden ofertar compradores verificados con licencia')

    const idOferta = publicacion.ofertas.length ? Math.max(...publicacion.ofertas.map((o) => o.id)) + 1 : 1
    const nueva = { ...oferta, id: idOferta, comprador: oferta.comprador.trim(), precio: Number(oferta.precio) }
    try {
      await onActualizar(publicacion.id, { ofertas: [...publicacion.ofertas, nueva] })
      setOferta(ofertaVacia)
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  const elegirOferta = (elegida) =>
    guardar({ estado: 'vendido', ofertaElegida: elegida })

  const deshacer = () => guardar({ estado: 'disponible', ofertaElegida: null })

  return (
    <section>
      <Button component={RouterLink} to="/publicaciones" sx={{ mb: 2 }}>
        ← Volver a publicaciones
      </Button>

      <div className="detalle">
        {/* Columna izquierda: la publicación */}
        <Paper className="panel-vidrio detalle-publicacion">
          <div className="detalle-foto">
            {publicacion.foto ? (
              <img src={publicacion.foto} alt={publicacion.titulo} />
            ) : (
              <span className="flotar">{info?.icono ?? '♻️'}</span>
            )}
          </div>
          <Stack direction="row" spacing={1} sx={{ mb: 1, flexWrap: 'wrap' }}>
            <Chip label={publicacion.tipo} className="chip-tipo" />
            {esEspecial && <Chip label="Solo verificados" color="warning" />}
            {vendido && <Chip label="Vendido" color="secondary" />}
          </Stack>
          <h1 className="detalle-titulo">{publicacion.titulo}</h1>
          <p className="tarjeta-datos">⚖️ {textoCantidad(publicacion.cantidad, publicacion.unidad)}</p>
          <p className="tarjeta-datos">📍 {publicacion.barrio}</p>
          <p className="tarjeta-datos">👤 {publicacion.vendedor}</p>

          <div className="precio-vivo">
            {precio !== null ? (
              <>
                <span>Precio estimado</span>
                <strong>{formatoPesos(precio)}</strong>
                {mejor && (
                  <small>
                    La mejor oferta está {mejor.precio >= precio ? 'por encima' : 'por debajo'} del estimado.
                  </small>
                )}
              </>
            ) : (
              <span>Sin precio por kilo: aquí los compradores ofertan directamente.</span>
            )}
          </div>

          {!vendido && (
            <Button variant="outlined" fullWidth sx={{ mt: 2 }} component={RouterLink}
              to={`/publicaciones/editar/${publicacion.id}`}>
              Editar publicación
            </Button>
          )}
        </Paper>

        {/* Columna derecha: ofertas o trato cerrado */}
        <div>
          {vendido ? (
            <Paper className="panel-vidrio trato-cerrado">
              <span className="trato-icono flotar">🤝</span>
              <h2>¡Trato cerrado!</h2>
              <p className="trato-precio">{formatoPesos(publicacion.ofertaElegida.precio)}</p>
              <p>Precio final con <strong>{publicacion.ofertaElegida.comprador}</strong></p>

              <div className="datos-entrega">
                <h3>Datos para coordinar</h3>
                <p>👤 Vendedor: {publicacion.vendedor}</p>
                <p>📞 Celular: {publicacion.telefono}</p>
                {publicacion.correo && <p>✉️ Correo: {publicacion.correo}</p>}
                <p>📍 Barrio: {publicacion.barrio}</p>
                <p>
                  🚚{' '}
                  {publicacion.ofertaElegida.recoge
                    ? 'El comprador pasa a recoger el material.'
                    : 'El vendedor debe llevar el material al comprador.'}
                </p>
              </div>

              <Button onClick={deshacer} sx={{ mt: 2 }}>
                Deshacer y volver a ver ofertas
              </Button>
            </Paper>
          ) : (
            <>
              <h2 className="titulo-ofertas">
                Ofertas recibidas <span>{ordenadas.length}</span>
              </h2>

              {ordenadas.length === 0 && (
                <div className="vacio vacio-pequeno">
                  <span className="flotar">📭</span>
                  <p>Todavía no hay ofertas. ¡Pronto llegarán!</p>
                </div>
              )}

              <div className="lista-ofertas">
                {ordenadas.map((o) => (
                  <div key={o.id} className={`oferta ${o.id === mejor?.id ? 'oferta-mejor' : ''}`}>
                    {o.id === mejor?.id && <span className="cinta">Mejor oferta</span>}
                    <div className="oferta-info">
                      <strong>{o.comprador}</strong>
                      <span>
                        {o.recoge ? '🚚 Recoge el material' : '📦 Hay que llevarlo'}
                        {o.verificado && ' · ✅ Verificado'}
                      </span>
                    </div>
                    <div className="oferta-precio">{formatoPesos(o.precio)}</div>
                    <Button variant="contained" size="small" className="boton-3d" onClick={() => elegirOferta(o)}>
                      Elegir
                    </Button>
                  </div>
                ))}
              </div>

              {/* Formulario para simular que un comprador hace una oferta */}
              <Paper className="panel-vidrio" sx={{ p: 3, mt: 3 }}>
                <h3 className="titulo-form-oferta">Hacer una oferta (comprador)</h3>
                <form onSubmit={agregarOferta} noValidate>
                  <Stack spacing={2}>
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                      <TextField label="Nombre del comprador" value={oferta.comprador}
                        onChange={(e) => setOferta({ ...oferta, comprador: e.target.value })} />
                      <TextField label="Precio ofrecido" type="number" value={oferta.precio}
                        onChange={(e) => setOferta({ ...oferta, precio: e.target.value })} />
                    </Stack>
                    <Stack direction="row" sx={{ flexWrap: 'wrap' }}>
                      <FormControlLabel label="Recojo el material"
                        control={<Checkbox checked={oferta.recoge}
                          onChange={(e) => setOferta({ ...oferta, recoge: e.target.checked })} />} />
                      <FormControlLabel label="Soy comprador verificado con licencia"
                        control={<Checkbox checked={oferta.verificado}
                          onChange={(e) => setOferta({ ...oferta, verificado: e.target.checked })} />} />
                    </Stack>
                    {error && <Alert severity="error">{error}</Alert>}
                    <Button type="submit" variant="contained" className="boton-3d">
                      Enviar oferta
                    </Button>
                  </Stack>
                </form>
              </Paper>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
