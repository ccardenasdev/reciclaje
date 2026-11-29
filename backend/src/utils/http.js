// utils/http.js
// Ayudas que comparten todos los controladores.
import mongoose from 'mongoose'

// Campos que el cliente NO puede cambiar por su cuenta.
const PROTEGIDOS = ['_id', 'createdAt', 'updatedAt', '__v']

export function limpiar(body = {}) {
  const datos = { ...body }
  PROTEGIDOS.forEach((campo) => delete datos[campo])
  // Quitamos operadores de Mongo ($set, $unset...) para que nadie se salte las validaciones.
  Object.keys(datos).forEach((campo) => campo.startsWith('$') && delete datos[campo])
  return datos
}

// Un id con formato raro responde 400, nunca 500.
export function idValido(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400).json({ error: 'El id no tiene un formato válido' })
    return false
  }
  return true
}

// Errores de validación de Mongoose → 400 con mensajes claros.
export function responderError(error, res, next) {
  if (error.name === 'ValidationError') {
    const mensajes = Object.values(error.errors).map((e) => e.message)
    return res.status(400).json({ error: mensajes.join(', ') })
  }
  // Un dato con tipo incorrecto (ej. cantidad: "abc") llega como CastError, no como ValidationError.
  if (error.name === 'CastError') {
    return res.status(400).json({ error: `${error.path} no tiene un valor válido` })
  }
  next(error) // lo demás lo cierra el middleware de errores con un 500
}
