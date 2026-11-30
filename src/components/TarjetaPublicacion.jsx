import { Link as RouterLink } from 'react-router-dom'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'

import Tarjeta3D from './Tarjeta3D'
import { useSesion } from '../context/sesion'
import { puedeAdministrar } from '../utils/api'
import { NIVEL_PERMISO } from '../utils/permisos'
import { buscarTipo, calcularPrecio, formatoPesos, precioPedidoDe, textoCantidad } from '../utils/precio'

export default function TarjetaPublicacion({ publicacion, precios, onEliminar, onRestaurar }) {
  const info = buscarTipo(precios, publicacion.tipo)
  const precio = calcularPrecio(precios, publicacion)
  const pedido = precioPedidoDe(precios, publicacion)
  const nivel = NIVEL_PERMISO[info?.nivelPermiso]
  const recoleccion = info?.nivelPermiso === 'recoleccion'
  const vendido = publicacion.estado === 'vendido'
  const { usuario } = useSesion()
  const administra = puedeAdministrar(publicacion, usuario)

  return (
    <Tarjeta3D className={!publicacion.activo ? 'tarjeta-inactiva' : ''}>
      <div className="tarjeta-foto">
        {publicacion.foto ? (
          <img src={publicacion.foto} alt={publicacion.titulo} />
        ) : (
          <span className="tarjeta-icono flotar">{info?.icono ?? '♻️'}</span>
        )}

        <div className="tarjeta-etiquetas">
          <Chip size="small" label={publicacion.tipo} className="chip-tipo" />
          {nivel && <Chip size="small" label={nivel.texto} color={nivel.color} />}
          {vendido && <Chip size="small" label="Vendido" color="secondary" />}
          {!publicacion.activo && <Chip size="small" label="Eliminado" color="error" />}
        </div>
      </div>

      <div className="tarjeta-cuerpo">
        <h3 className="tarjeta-titulo">{publicacion.titulo}</h3>
        <p className="tarjeta-datos">
          ⚖️ {textoCantidad(publicacion.cantidad, publicacion.unidad)} · 📍 {publicacion.barrio}
        </p>
        <p className="tarjeta-datos">👤 {publicacion.vendedor}</p>

        <div className="tarjeta-precio">
          {recoleccion ? (
            <>
              <small>Esto no se vende</small>
              <strong className="texto-oferta">Solicitud de recolección</strong>
            </>
          ) : pedido ? (
            <>
              <small>{precio !== null && pedido !== precio ? `Pide · estimado ${formatoPesos(precio)}` : 'Pide'}</small>
              <strong>{formatoPesos(pedido)}</strong>
            </>
          ) : (
            <>
              <small>Sin precio por kilo</small>
              <strong className="texto-oferta">Ofertan directo</strong>
            </>
          )}
          <span className="contador-ofertas">
            {publicacion.ofertas.length} {publicacion.ofertas.length === 1 ? 'oferta' : 'ofertas'}
          </span>
        </div>

        {publicacion.activo ? (
          <Stack direction="row" spacing={1}>
            <Button
              variant="contained"
              size="small"
              className="boton-3d"
              component={RouterLink}
              to={`/publicaciones/${publicacion.id}`}
              sx={{ flex: 1 }}
            >
              {recoleccion ? 'Ver solicitud' : 'Ver ofertas'}
            </Button>
            {administra && (
              <>
                <Button variant="outlined" size="small" component={RouterLink} to={`/publicaciones/editar/${publicacion.id}`}>
                  Editar
                </Button>
                <Button variant="outlined" size="small" color="error" onClick={() => onEliminar(publicacion)}>
                  Eliminar
                </Button>
              </>
            )}
          </Stack>
        ) : administra && (
          <Button
            variant="outlined"
            size="small"
            fullWidth
            onClick={() => onRestaurar(publicacion.id)}
          >
            Restaurar publicación
          </Button>
        )}
      </div>
    </Tarjeta3D>
  )
}
