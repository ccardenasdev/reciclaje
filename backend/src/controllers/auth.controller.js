import * as service from '../services/auth.service.js'
import { responderError } from '../utils/http.js'

export async function registro(req, res, next) {
  try {
    const usuario = await service.registrar(req.body ?? {})
    res.status(201).json({ usuario, token: service.generarToken(usuario) })
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ error: 'Ya existe una cuenta con ese correo' })
    if (error.status) return res.status(error.status).json({ error: error.message })
    responderError(error, res, next)
  }
}

export async function login(req, res, next) {
  try {
    const { correo, contrasena } = req.body ?? {}
    const usuario = await service.login(correo, contrasena)
    // Mismo mensaje para "no existe" y "contraseña mala": así no se puede averiguar qué correos están registrados.
    if (!usuario) return res.status(401).json({ error: 'Correo o contraseña incorrectos' })
    res.json({ usuario, token: service.generarToken(usuario) })
  } catch (error) {
    next(error)
  }
}

export function yo(req, res) {
  res.json(req.usuario)
}
