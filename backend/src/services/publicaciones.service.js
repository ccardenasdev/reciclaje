import { Publicacion } from '../models/publicacion.js'

export function listar(filtro = {}) {
  return Publicacion.find(filtro).sort({ createdAt: -1 })
}

export function buscarPorId(id) {
  return Publicacion.findById(id)
}

export function crear(datos) {
  return Publicacion.create({ ...datos, activo: true, estado: 'disponible', ofertas: [], ofertaElegida: null })
}

export async function actualizar(id, datos) {
  const publicacion = await Publicacion.findById(id)
  if (!publicacion) return null
  publicacion.set(datos)
  return publicacion.save()
}

export function desactivar(id) {
  return Publicacion.findByIdAndUpdate(id, { activo: false }, { new: true })
}
