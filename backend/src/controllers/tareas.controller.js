// controllers/tareas.controller.js
// CRUD de tareas: recibe la petición, valida y responde. Los datos los maneja el servicio.
import * as service from '../services/tareas.service.js'
import { idValido, limpiar, responderError } from '../utils/http.js'

// GET /tareas  (opcional: ?completada=true|false  y/o  ?categoria=Urgente)
export async function listar(req, res, next) {
  try {
    const filtro = {}
    if (req.query.completada !== undefined) filtro.completada = req.query.completada === 'true'
    if (req.query.categoria) filtro.categoria = String(req.query.categoria)
    res.json(await service.listar(filtro))
  } catch (error) {
    next(error)
  }
}

// GET /tareas/:id
export async function obtener(req, res, next) {
  if (!idValido(req, res)) return
  try {
    const tarea = await service.buscarPorId(req.params.id)
    if (!tarea) return res.status(404).json({ error: 'Tarea no encontrada' })
    res.json(tarea)
  } catch (error) {
    next(error)
  }
}

// POST /tareas
export async function crear(req, res, next) {
  try {
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ error: 'El cuerpo de la petición está vacío' })
    }
    res.status(201).json(await service.crear(limpiar(req.body)))
  } catch (error) {
    responderError(error, res, next)
  }
}

// PUT / PATCH /tareas/:id  (cambia solo los campos enviados, ej. { "completada": true })
export async function actualizar(req, res, next) {
  if (!idValido(req, res)) return
  try {
    const tarea = await service.actualizar(req.params.id, limpiar(req.body))
    if (!tarea) return res.status(404).json({ error: 'Tarea no encontrada' })
    res.json(tarea)
  } catch (error) {
    responderError(error, res, next)
  }
}

// DELETE /tareas/:id
export async function eliminar(req, res, next) {
  if (!idValido(req, res)) return
  try {
    const tarea = await service.eliminar(req.params.id)
    if (!tarea) return res.status(404).json({ error: 'Tarea no encontrada' })
    res.status(204).send()
  } catch (error) {
    next(error)
  }
}
