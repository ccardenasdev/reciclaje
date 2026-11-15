// hooks/useCrud.js
// Un CRUD en memoria cuyos datos iniciales llegan mediante fetch.
// Hoy fetch lee un archivo .json; cuando tengamos el backend solo cambia la URL.
import { useEffect, useState } from 'react'

export function useCrud(url) {
  const [items, setItems] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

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
        // Nos aseguramos de que cada elemento tenga un id numérico.
        setItems(datos.map((item, index) => ({ ...item, id: Number(item.id ?? index + 1) })))
      } catch (e) {
        if (e.name !== 'AbortError') setError(e.message)
      } finally {
        if (!control.signal.aborted) setCargando(false)
      }
    }

    cargar()
    return () => control.abort()
  }, [url])

  // 2. Las operaciones del CRUD (por ahora en memoria).

  const crear = (nuevo) => {
    const id = items.length ? Math.max(...items.map((i) => i.id)) + 1 : 1
    setItems([...items, { ...nuevo, id }])
    return id
  }

  const actualizar = (id, datos) =>
    setItems(items.map((item) => (item.id === id ? { ...item, ...datos } : item)))

  // Soft delete: no borramos el registro, solo lo marcamos como inactivo.
  const eliminar = (id) => actualizar(id, { activo: false })

  // Para recuperar algo que se eliminó por error.
  const restaurar = (id) => actualizar(id, { activo: true })

  return { items, crear, actualizar, eliminar, restaurar, cargando, error }
}
