// Única fuente de verdad para validar quién vende y quién compra cada material.
// Debe coincidir con public/data/precios.json (lo revisa src/pruebas/permisos.test.js).
export const MATERIALES = [
  { tipo: 'Cartón', precioKilo: 450, nivelPermiso: 'libre', permisoCompra: null, permisoVentaEmpresa: null },
  { tipo: 'Papel de archivo', precioKilo: 600, nivelPermiso: 'libre', permisoCompra: null, permisoVentaEmpresa: null },
  { tipo: 'Plástico PET', precioKilo: 1200, nivelPermiso: 'libre', permisoCompra: null, permisoVentaEmpresa: null },
  { tipo: 'Tapas plásticas', precioKilo: 1500, nivelPermiso: 'libre', permisoCompra: null, permisoVentaEmpresa: null },
  { tipo: 'Vidrio', precioKilo: 150, nivelPermiso: 'libre', permisoCompra: null, permisoVentaEmpresa: null },
  { tipo: 'Aluminio', precioKilo: 4000, nivelPermiso: 'libre', permisoCompra: null, permisoVentaEmpresa: null },
  { tipo: 'Chatarra (metal)', precioKilo: 900, nivelPermiso: 'libre', permisoCompra: null, permisoVentaEmpresa: null },
  { tipo: 'Cobre', precioKilo: 28000, nivelPermiso: 'libre', permisoCompra: null, permisoVentaEmpresa: null },
  { tipo: 'Aparato para reutilizar', precioKilo: 0, nivelPermiso: 'libre', permisoCompra: null, permisoVentaEmpresa: null },
  { tipo: 'Electrónicos', precioKilo: 0, nivelPermiso: 'verificado', permisoCompra: 'registro_gestor_raee', permisoVentaEmpresa: null },
  { tipo: 'Aceite de cocina usado', precioKilo: 0, nivelPermiso: 'verificado', permisoCompra: 'inscripcion_gestor_acu', permisoVentaEmpresa: 'inscripcion_generador_acu' },
  { tipo: 'Aceite de motor usado', precioKilo: 0, nivelPermiso: 'recoleccion', permisoCompra: 'permiso_acopiador_aceite_usado', permisoVentaEmpresa: null },
  { tipo: 'Residuos hospitalarios', precioKilo: 0, nivelPermiso: 'recoleccion', permisoCompra: 'licencia_ambiental', permisoVentaEmpresa: 'registro_generador_respel' },
]

export const TIPOS = MATERIALES.map((m) => m.tipo)

export const NOMBRE_PERMISO = {
  registro_gestor_raee: 'Registro de gestor RAEE',
  inscripcion_gestor_acu: 'Inscripción de gestor de aceite de cocina usado',
  inscripcion_generador_acu: 'Inscripción de generador de aceite de cocina usado',
  permiso_acopiador_aceite_usado: 'Permiso de acopiador de aceite usado',
  licencia_ambiental: 'Licencia ambiental',
  registro_generador_respel: 'Registro de generador de residuos peligrosos (RESPEL)',
}

export const buscarMaterial = (tipo) => MATERIALES.find((m) => m.tipo === tipo)

export const KILOS_POR_BOLSA = 3
// Como en las apps de transporte: nadie puede ofertar por debajo del 70 % del precio de referencia.
export const PORCENTAJE_MINIMO = 0.7

export function precioEstimado(tipo, cantidad, unidad) {
  const material = buscarMaterial(tipo)
  if (!material?.precioKilo) return null
  const kilos = (Number(cantidad) || 0) * (unidad === 'bolsas' ? KILOS_POR_BOLSA : 1)
  return Math.round(kilos * material.precioKilo)
}

export function precioMinimo(tipo, cantidad, unidad) {
  const estimado = precioEstimado(tipo, cantidad, unidad)
  return estimado === null ? 0 : Math.round(estimado * PORCENTAJE_MINIMO)
}

export const modalidadDe = (tipo) => (buscarMaterial(tipo)?.nivelPermiso === 'recoleccion' ? 'recoleccion' : 'venta')

const tienePermiso = (usuario, permiso) => Boolean(usuario?.permisos?.includes(permiso))

// Los hogares (persona natural) venden libre; a las empresas se les pide el registro de generador.
export function puedeVender(usuario, tipo) {
  const material = buscarMaterial(tipo)
  if (!usuario) return { permitido: false, falta: null, mensaje: 'Debes iniciar sesión' }
  if (!material) return { permitido: false, falta: null, mensaje: 'Ese material no existe' }
  const falta = usuario.tipoPersona === 'empresa' ? material.permisoVentaEmpresa : null
  if (falta && !tienePermiso(usuario, falta)) {
    return { permitido: false, falta, mensaje: `Para publicar ${tipo} como empresa necesitas: ${NOMBRE_PERMISO[falta]} aprobado` }
  }
  return { permitido: true, falta: null, mensaje: '' }
}

export function puedeComprar(usuario, tipo) {
  const material = buscarMaterial(tipo)
  if (!usuario) return { permitido: false, falta: null, mensaje: 'Debes iniciar sesión' }
  if (!material) return { permitido: false, falta: null, mensaje: 'Ese material no existe' }
  const falta = material.permisoCompra
  if (falta && !tienePermiso(usuario, falta)) {
    const accion = material.nivelPermiso === 'recoleccion' ? 'aceptar la recolección de' : 'comprar'
    return { permitido: false, falta, mensaje: `Para ${accion} ${tipo} necesitas: ${NOMBRE_PERMISO[falta]} aprobado` }
  }
  return { permitido: true, falta: null, mensaje: '' }
}
