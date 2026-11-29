import { useCallback, useEffect, useState } from 'react'

import { useSesion } from '../context/sesion'
import { pedirApi } from '../utils/api'

export function useApi(ruta) {
  const { token } = useSesion()
  const [datos, setDatos] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [version, setVersion] = useState(0)

  useEffect(() => {
    if (!ruta) return
    let vigente = true
    pedirApi(ruta, { token })
      .then((d) => vigente && (setDatos(d), setError(null)))
      .catch((e) => vigente && setError(e.message))
      .finally(() => vigente && setCargando(false))
    return () => {
      vigente = false
    }
  }, [ruta, token, version])

  const recargar = useCallback(() => setVersion((v) => v + 1), [])

  return { datos, cargando, error, recargar }
}
