const CLAVE = 'reciclaconecta-vendedor'

export function leerDatosVendedor() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE)) ?? {}
  } catch {
    return {}
  }
}

export function guardarDatosVendedor({ vendedor, correo, telefono, barrio }) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify({ vendedor, correo, telefono, barrio }))
  } catch {
  }
}

export function borrarDatosVendedor() {
  try {
    localStorage.removeItem(CLAVE)
  } catch {
  }
}
