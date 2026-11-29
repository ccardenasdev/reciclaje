// controllers/publicaciones.controller.js
// Recibe la petición, valida lo que llega y responde. Los datos los maneja el servicio.
import * as service from '../services/publicaciones.service.js'
import { idValido, limpiar, responderError } from '../utils/http.js'

// GET /publicaciones  (opcional: ?activo=true)
export async function listar(req, res, next) {
  try {
    const filtro = {}
    if (req.query.activo !== undefined) filtro.activo = req.query.activo === 'true'
    res.json(await service.listar(filtro))
  } catch (error) {
    next(error)
  }
}

// GET /publicaciones/:id
export async function obtener(req, res, next) {
  if (!idValido(req, res)) return
  try {
    const publicacion = await service.buscarPorId(req.params.id)
    if (!publicacion) return res.status(404).json({ error: 'Publicación no encontrada' })
    res.json(publicacion)
  } catch (error) {
    next(error)
  }
}

// POST /publicaciones
export async function crear(req, res, next) {
  try {
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ error: 'El cuerpo de la petición está vacío' })
    }
    const nueva = await service.crear(limpiar(req.body))
    res.status(201).json(nueva)
  } catch (error) {
    responderError(error, res, next)
  }
}

// PUT /publicaciones/:id  (cambia solo los campos enviados)
export async function actualizar(req, res, next) {
  if (!idValido(req, res)) return
  try {
    const publicacion = await service.actualizar(req.params.id, limpiar(req.body))
    if (!publicacion) return res.status(404).json({ error: 'Publicación no encontrada' })
    res.json(publicacion)
  } catch (error) {
    responderError(error, res, next)
  }
}

// DELETE /publicaciones/:id  (borrado lógico: activo = false)
export async function eliminar(req, res, next) {
  if (!idValido(req, res)) return
  try {
    const publicacion = await service.desactivar(req.params.id)
    if (!publicacion) return res.status(404).json({ error: 'Publicación no encontrada' })
    res.status(204).send()
  } catch (error) {
    next(error)
  }
}
