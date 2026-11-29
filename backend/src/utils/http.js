import mongoose from 'mongoose'

const PROTEGIDOS = ['_id', 'createdAt', 'updatedAt', '__v']

export function limpiar(body = {}) {
  const datos = { ...body }
  PROTEGIDOS.forEach((campo) => delete datos[campo])
  Object.keys(datos).forEach((campo) => campo.startsWith('$') && delete datos[campo])
  return datos
}

export function idValido(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400).json({ error: 'El id no tiene un formato válido' })
    return false
  }
  return true
}

export function responderError(error, res, next) {
  if (error.name === 'ValidationError') {
    const mensajes = Object.values(error.errors).map((e) => e.message)
    return res.status(400).json({ error: mensajes.join(', ') })
  }
  if (error.name === 'CastError') {
    return res.status(400).json({ error: `${error.path} no tiene un valor válido` })
  }
  next(error)
}
