import { buscarPorId, verificarToken } from '../services/auth.service.js'

async function leerUsuario(req) {
  const [tipo, token] = (req.headers.authorization || '').split(' ')
  if (tipo !== 'Bearer' || !token) return null
  try {
    const { sub } = verificarToken(token)
    // Se lee el usuario de la base en cada petición para que un cambio de roles o permisos aplique enseguida.
    return await buscarPorId(sub)
  } catch {
    return null
  }
}

export async function requiereSesion(req, res, next) {
  const usuario = await leerUsuario(req)
  if (!usuario) return res.status(401).json({ error: 'Debes iniciar sesión' })
  req.usuario = usuario
  next()
}

export async function sesionOpcional(req, res, next) {
  req.usuario = await leerUsuario(req)
  next()
}
