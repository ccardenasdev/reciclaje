import mongoose from 'mongoose'
import { Publicacion } from '../models/publicacion.js'

// Campos que el cliente NO puede cambiar por su cuenta.
const PROTEGIDOS = ['_id', 'createdAt', 'updatedAt', '__v']

function limpiar(body = {}) {
  const datos = { ...body }
  PROTEGIDOS.forEach((campo) => delete datos[campo])
  // Quitamos operadores de Mongo ($set, $unset...) para que nadie se salte las validaciones.
  Object.keys(datos).forEach((campo) => campo.startsWith('$') && delete datos[campo])
  return datos
}

// Un id con formato raro responde 400, nunca 500 (diapositiva 22).
function idValido(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400).json({ error: 'El id no tiene un formato válido' })
    return false
  }
  return true
}

// Errores de validación de Mongoose → 400 con mensajes claros.
function responderError(error, res, next) {
  if (error.name === 'ValidationError') {
    const mensajes = Object.values(error.errors).map((e) => e.message)
    return res.status(400).json({ error: mensajes.join(', ') })
  }
  // Un dato con tipo incorrecto en el PUT (ej. cantidad: "abc") llega como CastError, no como ValidationError.
  if (error.name === 'CastError') {
    return res.status(400).json({ error: `${error.path} no tiene un valor válido` })
  }
  next(error) // lo demás lo cierra el middleware de errores con un 500
}

// GET /publicaciones  (opcional: ?activo=true)
export async function listar(req, res, next) {
  try {
    const filtro = {}
    if (req.query.activo !== undefined) filtro.activo = req.query.activo === 'true'
    const publicaciones = await Publicacion.find(filtro).sort({ createdAt: -1 })
    res.json(publicaciones)
  } catch (error) {
    next(error)
  }
}

// GET /publicaciones/:id
export async function obtener(req, res, next) {
  if (!idValido(req, res)) return
  try {
    const publicacion = await Publicacion.findById(req.params.id)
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
    const datos = { ...limpiar(req.body), activo: true, estado: 'disponible', ofertas: [], ofertaElegida: null }
    const nueva = await Publicacion.create(datos)
    res.status(201).json(nueva)
  } catch (error) {
    responderError(error, res, next)
  }
}

// PUT /publicaciones/:id  (cambia solo los campos enviados)
export async function actualizar(req, res, next) {
  if (!idValido(req, res)) return
  try {
    const publicacion = await Publicacion.findByIdAndUpdate(req.params.id, limpiar(req.body), {
      new: true,
      runValidators: true,
    })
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
    const publicacion = await Publicacion.findByIdAndUpdate(req.params.id, { activo: false }, { new: true })
    if (!publicacion) return res.status(404).json({ error: 'Publicación no encontrada' })
    res.status(204).send()
  } catch (error) {
    next(error)
  }
}
