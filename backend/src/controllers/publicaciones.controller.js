import { modalidadDe, puedeComprar, puedeVender } from '../data/materiales.js'
import * as service from '../services/publicaciones.service.js'
import { idValido, limpiar, responderError } from '../utils/http.js'

// Estos campos solo cambian por sus propias rutas (ofertas, trato) o salen de la cuenta del usuario.
const NO_EDITABLES = ['vendedorId', 'vendedor', 'telefono', 'correo', 'ofertas', 'ofertaElegida', 'estado', 'modalidad', 'precioMinimo']

function soloEditables(body) {
  const datos = limpiar(body)
  NO_EDITABLES.forEach((campo) => delete datos[campo])
  return datos
}

async function cargar(req, res) {
  if (!idValido(req, res)) return null
  const publicacion = await service.buscarPorId(req.params.id)
  if (!publicacion) {
    res.status(404).json({ error: 'Publicación no encontrada' })
    return null
  }
  return publicacion
}

function soloDueno(publicacion, req, res) {
  if (service.puedeAdministrar(publicacion, req.usuario)) return true
  res.status(403).json({ error: 'Solo quien publicó (o un admin) puede hacer esto' })
  return false
}

export async function listar(req, res, next) {
  try {
    const filtro = {}
    if (req.query.activo !== undefined) filtro.activo = req.query.activo === 'true'
    const publicaciones = await service.listar(filtro)
    res.json(publicaciones.map((p) => service.ocultarContacto(p, req.usuario)))
  } catch (error) {
    next(error)
  }
}

export async function obtener(req, res, next) {
  try {
    const publicacion = await cargar(req, res)
    if (publicacion) res.json(service.ocultarContacto(publicacion, req.usuario))
  } catch (error) {
    next(error)
  }
}

export async function crear(req, res, next) {
  try {
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ error: 'El cuerpo de la petición está vacío' })
    }
    const datos = soloEditables(req.body)
    const regla = puedeVender(req.usuario, datos.tipo)
    if (datos.tipo && !regla.permitido) return res.status(403).json({ error: regla.mensaje, falta: regla.falta })
    const nueva = await service.crear(datos, req.usuario)
    res.status(201).json(service.ocultarContacto(nueva, req.usuario))
  } catch (error) {
    responderError(error, res, next)
  }
}

export async function actualizar(req, res, next) {
  try {
    const publicacion = await cargar(req, res)
    if (!publicacion || !soloDueno(publicacion, req, res)) return
    const datos = soloEditables(req.body)
    if (datos.tipo && datos.tipo !== publicacion.tipo) {
      const regla = puedeVender(req.usuario, datos.tipo)
      if (!regla.permitido) return res.status(403).json({ error: regla.mensaje, falta: regla.falta })
    }
    const actualizada = await service.actualizar(publicacion, datos)
    res.json(service.ocultarContacto(actualizada, req.usuario))
  } catch (error) {
    responderError(error, res, next)
  }
}

export async function eliminar(req, res, next) {
  try {
    const publicacion = await cargar(req, res)
    if (!publicacion || !soloDueno(publicacion, req, res)) return
    await service.desactivar(publicacion)
    res.status(204).send()
  } catch (error) {
    next(error)
  }
}

export async function ofertar(req, res, next) {
  try {
    const publicacion = await cargar(req, res)
    if (!publicacion) return
    if (service.esDueno(publicacion, req.usuario)) {
      return res.status(403).json({ error: 'No puedes ofertar en tu propia publicación' })
    }
    if (!publicacion.activo || publicacion.estado !== 'disponible') {
      return res.status(400).json({ error: 'Esta publicación ya no recibe ofertas' })
    }
    const regla = puedeComprar(req.usuario, publicacion.tipo)
    if (!regla.permitido) return res.status(403).json({ error: regla.mensaje, falta: regla.falta })

    const precio = Number(req.body?.precio ?? 0)
    let fechaPropuesta = null
    // En recolección no hay precio por material: el gestor propone fecha y, si quiere, la tarifa del servicio.
    if (modalidadDe(publicacion.tipo) === 'recoleccion') {
      fechaPropuesta = new Date(req.body?.fechaPropuesta)
      if (Number.isNaN(fechaPropuesta.getTime())) return res.status(400).json({ error: 'Propón una fecha de recolección' })
      if (!(precio >= 0)) return res.status(400).json({ error: 'La tarifa no puede ser negativa' })
    } else if (!(precio > 0)) {
      return res.status(400).json({ error: 'El precio debe ser mayor a 0' })
    } else if (precio < publicacion.precioMinimo) {
      return res.status(400).json({ error: `La oferta mínima para esta publicación es ${publicacion.precioMinimo}`, minimo: publicacion.precioMinimo })
    }
    const actualizada = await service.agregarOferta(publicacion, req.usuario, { precio, fechaPropuesta, recoge: req.body?.recoge })
    res.status(201).json(service.ocultarContacto(actualizada, req.usuario))
  } catch (error) {
    responderError(error, res, next)
  }
}

export async function elegirOferta(req, res, next) {
  try {
    const publicacion = await cargar(req, res)
    if (!publicacion || !soloDueno(publicacion, req, res)) return
    const oferta = publicacion.ofertas.find((o) => o.id === Number(req.body?.ofertaId))
    if (!oferta) return res.status(400).json({ error: 'Esa oferta no existe en esta publicación' })
    const actualizada = await service.elegirOferta(publicacion, oferta)
    res.json(service.ocultarContacto(actualizada, req.usuario))
  } catch (error) {
    responderError(error, res, next)
  }
}

export async function deshacerTrato(req, res, next) {
  try {
    const publicacion = await cargar(req, res)
    if (!publicacion || !soloDueno(publicacion, req, res)) return
    const actualizada = await service.deshacerTrato(publicacion)
    res.json(service.ocultarContacto(actualizada, req.usuario))
  } catch (error) {
    next(error)
  }
}
