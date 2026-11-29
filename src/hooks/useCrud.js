import { useCallback, useEffect, useState } from 'react'

import { pedirApi } from '../utils/api'

const conId = (item, index = 0) => ({ ...item, id: String(item.id ?? item._id ?? index + 1) })

export function useCrud(url, { borradoLogico = true, token = null } = {}) {
  const [items, setItems] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [version, setVersion] = useState(0)

  const esApi = url.startsWith('http')

  // El token entra en las dependencias: al iniciar o cerrar sesión se recarga la lista,
  // porque el backend muestra u oculta los datos de contacto según quién pregunta.
  useEffect(() => {
    const control = new AbortController()

    async function cargar() {
      try {
        setCargando(true)
        setError(null)
        const res = await fetch(url, {
          signal: control.signal,
          headers: esApi && token ? { Authorization: `Bearer ${token}` } : {},
        })
        if (!res.ok) throw new Error(`No se pudo cargar ${url} (${res.status})`)
        const datos = await res.json()
        setItems(datos.map(conId))
      } catch (e) {
        if (e.name !== 'AbortError') setError(e.message)
      } finally {
        if (!control.signal.aborted) setCargando(false)
      }
    }

    cargar()
    return () => control.abort()
  }, [url, token, esApi, version])

  const recargar = useCallback(() => setVersion((v) => v + 1), [])

  const pedir = (ruta, metodo, cuerpo) => pedirApi(ruta, { metodo, cuerpo, token })

  const reemplazar = (guardado) => {
    const item = conId(guardado)
    setItems((actuales) => actuales.map((i) => (i.id === item.id ? item : i)))
    return item
  }

  const crear = async (nuevo) => {
    if (esApi) {
      const item = conId(await pedir(url, 'POST', nuevo))
      setItems((actuales) => [item, ...actuales])
      return item.id
    }
    const id = String(items.length ? Math.max(...items.map((i) => Number(i.id))) + 1 : 1)
    setItems((actuales) => [...actuales, { ...nuevo, id }])
    return id
  }

  const actualizar = async (id, datos) => {
    if (esApi) {
      const guardado = await pedir(`${url}/${id}`, 'PUT', datos)
      if (guardado) return reemplazar(guardado)
    }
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

  const accion = async (id, subruta, metodo, cuerpo) => reemplazar(await pedir(`${url}/${id}/${subruta}`, metodo, cuerpo))

  return { items, crear, actualizar, eliminar, restaurar, accion, recargar, cargando, error }
}
