import { Tarea } from '../models/tarea.js'

export function listar(filtro = {}) {
  return Tarea.find(filtro).sort({ createdAt: -1 })
}

export function buscarPorId(id) {
  return Tarea.findById(id)
}

export function crear(datos) {
  return Tarea.create(datos)
}

export function actualizar(id, datos) {
  return Tarea.findByIdAndUpdate(id, datos, { new: true, runValidators: true })
}

export function eliminar(id) {
  return Tarea.findByIdAndDelete(id)
}
