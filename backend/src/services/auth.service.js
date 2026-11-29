import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { Usuario } from '../models/usuario.js'

const CAMPOS_REGISTRO = ['nombre', 'correo', 'contrasena', 'telefono', 'barrio', 'tipoPersona', 'razonSocial', 'nit', 'roles']

export function generarToken(usuario) {
  return jwt.sign({ sub: usuario.id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRA || '7d' })
}

export function verificarToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET)
}

export function buscarPorId(id) {
  return Usuario.findById(id)
}

export async function registrar(body, { permitirAdmin = false } = {}) {
  const datos = {}
  CAMPOS_REGISTRO.forEach((campo) => {
    if (body[campo] !== undefined) datos[campo] = body[campo]
  })

  if (typeof datos.contrasena !== 'string' || datos.contrasena.length < 8) {
    const error = new Error('la contraseña debe tener al menos 8 caracteres')
    error.status = 400
    throw error
  }
  // El rol admin nunca se puede pedir desde el registro público.
  if (Array.isArray(datos.roles) && !permitirAdmin) datos.roles = datos.roles.filter((r) => r !== 'admin')

  datos.contrasena = await bcrypt.hash(datos.contrasena, 10)
  return Usuario.create(datos)
}

export async function login(correo, contrasena) {
  if (typeof correo !== 'string' || typeof contrasena !== 'string') return null
  const usuario = await Usuario.findOne({ correo: correo.trim().toLowerCase() }).select('+contrasena')
  if (!usuario) return null
  const valida = await bcrypt.compare(contrasena, usuario.contrasena)
  return valida ? usuario : null
}
