export const esAdmin = (usuario) => Boolean(usuario?.roles.includes('admin'))

export function requiereRol(rol) {
  return (req, res, next) => {
    if (!req.usuario?.roles.includes(rol)) return res.status(403).json({ error: 'No tienes permiso para hacer esto' })
    next()
  }
}
