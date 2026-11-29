export const API = import.meta.env.VITE_API_URL

export async function pedirApi(ruta, { metodo = 'GET', cuerpo, token } = {}) {
  const res = await fetch(ruta.startsWith('http') ? ruta : `${API}${ruta}`, {
    method: metodo,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: cuerpo ? JSON.stringify(cuerpo) : undefined,
  })
  if (res.status === 204) return null
  const datos = await res.json().catch(() => ({}))
  if (!res.ok) {
    const error = new Error(datos.error || `Error ${res.status}`)
    error.status = res.status
    throw error
  }
  return datos
}

export const esAdmin = (usuario) => Boolean(usuario?.roles?.includes('admin'))

export const esDueno = (publicacion, usuario) =>
  Boolean(usuario && publicacion?.vendedorId && String(publicacion.vendedorId) === String(usuario.id))

export const puedeAdministrar = (publicacion, usuario) => esAdmin(usuario) || esDueno(publicacion, usuario)
