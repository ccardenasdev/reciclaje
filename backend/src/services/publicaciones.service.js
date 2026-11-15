// services/publicaciones.service.js
// Aquí vive todo lo que toca la base de datos. El controlador no habla con Mongoose directamente:
// le pide los datos a este servicio (igual que productos.service.js del ejemplo de clase).
import { Publicacion } from '../models/publicacion.js'

// GET /publicaciones  (filtro opcional: { activo: true/false })
export function listar(filtro = {}) {
  return Publicacion.find(filtro).sort({ createdAt: -1 })
}

export function buscarPorId(id) {
  return Publicacion.findById(id)
}

// Toda publicación nueva empieza activa, disponible y sin ofertas.
export function crear(datos) {
  return Publicacion.create({ ...datos, activo: true, estado: 'disponible', ofertas: [], ofertaElegida: null })
}

// Cambia solo los campos enviados y valida con las reglas del modelo.
export function actualizar(id, datos) {
  return Publicacion.findByIdAndUpdate(id, datos, { new: true, runValidators: true })
}

// Borrado lógico: no se borra, se marca activo = false.
export function desactivar(id) {
  return Publicacion.findByIdAndUpdate(id, { activo: false }, { new: true })
}
