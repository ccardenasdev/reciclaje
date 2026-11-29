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

export function actualizar(id, datos) {
  return Publicacion.findByIdAndUpdate(id, datos, { new: true, runValidators: true })
}

export function desactivar(id) {
  return Publicacion.findByIdAndUpdate(id, { activo: false }, { new: true })
}
