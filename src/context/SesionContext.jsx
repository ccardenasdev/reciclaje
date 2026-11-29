import { useCallback, useEffect, useMemo, useState } from 'react'

import { SesionContext } from './sesion'
import { API, pedirApi } from '../utils/api'

const CLAVE = 'reciclaconecta-token'

function leerToken() {
  try {
    return localStorage.getItem(CLAVE)
  } catch {
    return null
  }
}

function guardarToken(token) {
  try {
    if (token) localStorage.setItem(CLAVE, token)
    else localStorage.removeItem(CLAVE)
  } catch {
    return
  }
}

export default function SesionProvider({ children }) {
  const [token, setToken] = useState(() => (API ? leerToken() : null))
  const [usuario, setUsuario] = useState(null)
  const [cargando, setCargando] = useState(Boolean(API && leerToken()))

  const entrar = useCallback(({ usuario: nuevo, token: nuevoToken }) => {
    guardarToken(nuevoToken)
    setToken(nuevoToken)
    setUsuario(nuevo)
    return nuevo
  }, [])

  const cerrarSesion = useCallback(() => {
    guardarToken(null)
    setToken(null)
    setUsuario(null)
  }, [])

  const refrescarUsuario = useCallback(async () => {
    if (!token) return null
    const yo = await pedirApi('/auth/yo', { token })
    setUsuario(yo)
    return yo
  }, [token])

  useEffect(() => {
    if (!token || usuario) return
    let vigente = true
    pedirApi('/auth/yo', { token })
      .then((yo) => vigente && setUsuario(yo))
      .catch(() => vigente && cerrarSesion())
      .finally(() => vigente && setCargando(false))
    return () => {
      vigente = false
    }
  }, [token, usuario, cerrarSesion])

  const valor = useMemo(
    () => ({
      disponible: Boolean(API),
      usuario,
      token,
      cargando,
      iniciarSesion: (correo, contrasena) =>
        pedirApi('/auth/login', { metodo: 'POST', cuerpo: { correo, contrasena } }).then(entrar),
      registrarse: (datos) => pedirApi('/auth/registro', { metodo: 'POST', cuerpo: datos }).then(entrar),
      cerrarSesion,
      refrescarUsuario,
    }),
    [usuario, token, cargando, entrar, cerrarSesion, refrescarUsuario],
  )

  return <SesionContext.Provider value={valor}>{children}</SesionContext.Provider>
}
