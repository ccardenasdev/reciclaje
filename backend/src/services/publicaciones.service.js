import { Publicacion } from '../models/publicacion.js'
import { esAdmin } from '../middlewares/roles.js'

export function listar(filtro = {}) {
  return Publicacion.find(filtro).sort({ createdAt: -1 })
}

export function buscarPorId(id) {
  return Publicacion.findById(id)
}

// Nombre, teléfono y correo salen siempre de la cuenta: así nadie publica a nombre de otra persona.
export function crear(datos, usuario) {
  return Publicacion.create({
    ...datos,
    vendedorId: usuario.id,
    vendedor: usuario.tipoPersona === 'empresa' && usuario.razonSocial ? usuario.razonSocial : usuario.nombre,
    telefono: usuario.telefono,
    correo: usuario.correo,
    barrio: datos.barrio || usuario.barrio,
    activo: true,
    estado: 'disponible',
    ofertas: [],
    ofertaElegida: null,
  })
}

export function esDueno(publicacion, usuario) {
  return Boolean(usuario && publicacion.vendedorId && String(publicacion.vendedorId) === String(usuario.id))
}

// Las publicaciones viejas no tienen dueño: solo un admin puede tocarlas.
export function puedeAdministrar(publicacion, usuario) {
  return esAdmin(usuario) || esDueno(publicacion, usuario)
}

export function actualizar(publicacion, datos) {
  publicacion.set(datos)
  return publicacion.save()
}

export function desactivar(publicacion) {
  publicacion.activo = false
  return publicacion.save()
}

export function agregarOferta(publicacion, usuario, { precio, fechaPropuesta = null, recoge }) {
  const siguiente = publicacion.ofertas.reduce((max, o) => Math.max(max, o.id), 0) + 1
  publicacion.ofertas.push({
    id: siguiente,
    compradorId: usuario.id,
    comprador: usuario.tipoPersona === 'empresa' && usuario.razonSocial ? usuario.razonSocial : usuario.nombre,
    precio,
    fechaPropuesta,
    recoge: recoge !== false,
    verificado: usuario.nivelVerificacion !== 'basico' || usuario.permisos.length > 0,
  })
  return publicacion.save()
}

export function elegirOferta(publicacion, oferta) {
  publicacion.estado = 'vendido'
  publicacion.ofertaElegida = oferta.toObject ? oferta.toObject() : oferta
  return publicacion.save()
}

export function deshacerTrato(publicacion) {
  publicacion.estado = 'disponible'
  publicacion.ofertaElegida = null
  return publicacion.save()
}

// El teléfono y el correo del vendedor solo los ven el dueño, el comprador elegido y un admin.
export function ocultarContacto(publicacion, usuario) {
  const datos = publicacion.toJSON()
  const compradorElegido =
    usuario && datos.ofertaElegida?.compradorId && String(datos.ofertaElegida.compradorId) === String(usuario.id)
  if (!puedeAdministrar(publicacion, usuario) && !compradorElegido) {
    delete datos.telefono
    delete datos.correo
  }
  return datos
}
