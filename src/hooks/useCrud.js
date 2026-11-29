// hooks/useCrud.js
// CRUD con dos modos:
//  - Si la URL es de la API (empieza por http), cada operación se guarda en MongoDB.
//  - Si la URL es un .json (ej. /data/precios.json), los cambios quedan solo en memoria.
// opciones.borradoLogico: true (publicaciones) marca activo = false; false (tareas) la quita de la lista.
import { useEffect, useState } from 'react'

export function useCrud(url, { borradoLogico = true } = {}) {
  const [items, setItems] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  const esApi = url.startsWith('http')

  // 1. Cargar los datos iniciales al montar el componente.
  useEffect(() => {
    const control = new AbortController()

    async function cargar() {
      try {
        setCargando(true)
        setError(null)

        const res = await fetch(url, { signal: control.signal })
        if (!res.ok) throw new Error(`No se pudo cargar ${url} (${res.status})`)

        const datos = await res.json()
        // Mongo devuelve el id como texto ("6af9..."); el .json como número. Los guardamos siempre como texto.
        setItems(datos.map((item, index) => ({ ...item, id: String(item.id ?? item._id ?? index + 1) })))
      } catch (e) {
        if (e.name !== 'AbortError') setError(e.message)
      } finally {
        if (!control.signal.aborted) setCargando(false)
      }
    }

    cargar()
    return () => control.abort()
  }, [url])

  // Hace la petición a la API y devuelve la respuesta (o lanza el mensaje de error del backend).
  async function pedir(ruta, metodo, cuerpo) {
    const res = await fetch(ruta, {
      method: metodo,
      headers: { 'Content-Type': 'application/json' },
      body: cuerpo ? JSON.stringify(cuerpo) : undefined,
    })
    if (res.status === 204) return null
    const datos = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(datos.error || `Error ${res.status}`)
    return datos
  }

  // 2. Las operaciones del CRUD. Son async: devuelven una promesa.

  const crear = async (nuevo) => {
    if (esApi) {
      const guardado = await pedir(url, 'POST', nuevo)
      const item = { ...guardado, id: String(guardado.id ?? guardado._id) }
      setItems((actuales) => [item, ...actuales])
      return item.id
    }
    const id = String(items.length ? Math.max(...items.map((i) => Number(i.id))) + 1 : 1)
    setItems((actuales) => [...actuales, { ...nuevo, id }])
    return id
  }

  const actualizar = async (id, datos) => {
    if (esApi) await pedir(`${url}/${id}`, 'PUT', datos)
    setItems((actuales) => actuales.map((item) => (item.id === id ? { ...item, ...datos } : item)))
  }

  // Soft delete: no borramos el registro, solo lo marcamos como inactivo.
  // Con borradoLogico = false el backend lo borra de verdad y aquí lo sacamos de la lista.
  const eliminar = async (id) => {
    if (esApi) await pedir(`${url}/${id}`, 'DELETE')
    setItems((actuales) =>
      borradoLogico
        ? actuales.map((item) => (item.id === id ? { ...item, activo: false } : item))
        : actuales.filter((item) => item.id !== id),
    )
  }

  // Para recuperar algo que se eliminó por error.
  const restaurar = (id) => actualizar(id, { activo: true })

  return { items, crear, actualizar, eliminar, restaurar, cargando, error }
}
