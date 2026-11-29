import { useEffect, useState } from 'react'

export function useCrud(url, { borradoLogico = true } = {}) {
  const [items, setItems] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  const esApi = url.startsWith('http')

  useEffect(() => {
    const control = new AbortController()

    async function cargar() {
      try {
        setCargando(true)
        setError(null)

        const res = await fetch(url, { signal: control.signal })
        if (!res.ok) throw new Error(`No se pudo cargar ${url} (${res.status})`)

        const datos = await res.json()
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

  const eliminar = async (id) => {
    if (esApi) await pedir(`${url}/${id}`, 'DELETE')
    setItems((actuales) =>
      borradoLogico
        ? actuales.map((item) => (item.id === id ? { ...item, activo: false } : item))
        : actuales.filter((item) => item.id !== id),
    )
  }

  const restaurar = (id) => actualizar(id, { activo: true })

  return { items, crear, actualizar, eliminar, restaurar, cargando, error }
}
