import { useState } from 'react'
import { Link as RouterLink, useLocation, useParams } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import Chip from '@mui/material/Chip'
import FormControlLabel from '@mui/material/FormControlLabel'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'

import EstadoCarga from '../../components/EstadoCarga'
import { useSesion } from '../../context/sesion'
import { esDueno, puedeAdministrar } from '../../utils/api'
import { buscarTipo, calcularPrecio, formatoPesos, mejorOferta, textoCantidad } from '../../utils/precio'
import NoEncontrada from '../NoEncontrada'

const ofertaVacia = { precio: '', recoge: true }

export default function Detalle({ items, precios, cargando, onAccion }) {
  const { id } = useParams()
  const location = useLocation()
  const { disponible, usuario } = useSesion()
  const [oferta, setOferta] = useState(ofertaVacia)
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  if (cargando) return <EstadoCarga cargando />

  const publicacion = items.find((p) => p.id === id)
  if (!publicacion || !publicacion.activo) return <NoEncontrada />

  const info = buscarTipo(precios, publicacion.tipo)
  const precio = calcularPrecio(precios, publicacion)
  const esEspecial = info?.categoria === 'especial'
  const vendido = publicacion.estado === 'vendido'
  const mejor = mejorOferta(publicacion.ofertas)
  const ordenadas = [...publicacion.ofertas].sort((a, b) => b.precio - a.precio)
  const administra = puedeAdministrar(publicacion, usuario)
  const propia = esDueno(publicacion, usuario)

  const ejecutar = async (subruta, metodo, cuerpo) => {
    setEnviando(true)
    try {
      await onAccion(publicacion.id, subruta, metodo, cuerpo)
      setError('')
      return true
    } catch (e) {
      setError(e.message)
      return false
    } finally {
      setEnviando(false)
    }
  }

  const enviarOferta = async (e) => {
    e.preventDefault()
    if (!(Number(oferta.precio) > 0)) return setError('El precio debe ser mayor a 0')
    if (await ejecutar('ofertas', 'POST', { precio: Number(oferta.precio), recoge: oferta.recoge })) setOferta(ofertaVacia)
  }

  return (
    <section>
      <Button component={RouterLink} to="/publicaciones" sx={{ mb: 2 }}>
        ← Volver a publicaciones
      </Button>

      <div className="detalle">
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
            {propia && <Chip label="Tu publicación" color="primary" variant="outlined" />}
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

          {!vendido && administra && (
            <Button variant="outlined" fullWidth sx={{ mt: 2 }} component={RouterLink}
              to={`/publicaciones/editar/${publicacion.id}`}>
              Editar publicación
            </Button>
          )}
        </Paper>

        <div>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          {vendido ? (
            <Paper className="panel-vidrio trato-cerrado">
              <span className="trato-icono flotar">🤝</span>
              <h2>¡Trato cerrado!</h2>
              <p className="trato-precio">{formatoPesos(publicacion.ofertaElegida?.precio ?? 0)}</p>
              <p>Precio final con <strong>{publicacion.ofertaElegida?.comprador ?? 'el comprador'}</strong></p>

              {publicacion.telefono ? (
                <div className="datos-entrega">
                  <h3>Datos para coordinar</h3>
                  <p>👤 Vendedor: {publicacion.vendedor}</p>
                  <p>📞 Celular: {publicacion.telefono}</p>
                  {publicacion.correo && <p>✉️ Correo: {publicacion.correo}</p>}
                  <p>📍 Barrio: {publicacion.barrio}</p>
                  <p>
                    🚚{' '}
                    {publicacion.ofertaElegida?.recoge
                      ? 'El comprador pasa a recoger el material.'
                      : 'El vendedor debe llevar el material al comprador.'}
                  </p>
                </div>
              ) : (
                <p className="texto-suave">Los datos de contacto solo los ven el vendedor y el comprador elegido.</p>
              )}

              {administra && (
                <Button onClick={() => ejecutar('trato', 'DELETE')} disabled={enviando} sx={{ mt: 2 }}>
                  Deshacer y volver a ver ofertas
                </Button>
              )}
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
                    {administra && (
                      <Button variant="contained" size="small" className="boton-3d" disabled={enviando}
                        onClick={() => ejecutar('trato', 'PATCH', { ofertaId: o.id })}>
                        Elegir
                      </Button>
                    )}
                  </div>
                ))}
              </div>

              {!propia && (
                <Paper className="panel-vidrio" sx={{ p: 3, mt: 3 }}>
                  <h3 className="titulo-form-oferta">Hacer una oferta</h3>
                  {!disponible ? (
                    <Alert severity="info">Para ofertar hace falta el backend (modo de prueba con .json).</Alert>
                  ) : !usuario ? (
                    <Stack spacing={2}>
                      <p className="texto-suave">Ingresa con tu cuenta para enviar una oferta.</p>
                      <Button variant="contained" className="boton-3d" component={RouterLink} to="/ingresar"
                        state={{ desde: location.pathname }}>
                        Ingresar para ofertar
                      </Button>
                    </Stack>
                  ) : (
                    <form onSubmit={enviarOferta} noValidate>
                      <Stack spacing={2}>
                        <p className="texto-suave">Ofertas como <strong>{usuario.razonSocial || usuario.nombre}</strong>.</p>
                        <TextField label="Precio ofrecido" type="number" value={oferta.precio}
                          onChange={(e) => setOferta({ ...oferta, precio: e.target.value })} />
                        <FormControlLabel label="Recojo el material"
                          control={<Checkbox checked={oferta.recoge}
                            onChange={(e) => setOferta({ ...oferta, recoge: e.target.checked })} />} />
                        <Button type="submit" variant="contained" className="boton-3d" disabled={enviando}>
                          Enviar oferta
                        </Button>
                      </Stack>
                    </form>
                  )}
                </Paper>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  )
}
