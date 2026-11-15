// utils/datosVendedor.js
// Guarda en el navegador el nombre, correo, teléfono y barrio de quien publica,
// para llenar el formulario solo la próxima vez. Cada persona lo ve solo en su navegador.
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
    // Si el navegador no deja guardar (modo privado), simplemente no se recuerda.
  }
}

export function borrarDatosVendedor() {
  try {
    localStorage.removeItem(CLAVE)
  } catch {
    // nada que hacer
  }
}
