// services/tareas.service.js
// Todo lo que toca la colección "tareas" de la base de datos.
import { Tarea } from '../models/tarea.js'

// filtro opcional: { completada: true/false }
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

// Aquí sí se borra de verdad (las tareas no necesitan historial).
export function eliminar(id) {
  return Tarea.findByIdAndDelete(id)
}
