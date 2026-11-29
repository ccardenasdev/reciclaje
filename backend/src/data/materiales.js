// Única fuente de verdad para validar quién vende y quién compra cada material.
// Debe coincidir con public/data/precios.json (lo revisa src/pruebas/permisos.test.js).
export const MATERIALES = [
  { tipo: 'Cartón', nivelPermiso: 'libre', permisoCompra: null, permisoVentaEmpresa: null },
  { tipo: 'Papel de archivo', nivelPermiso: 'libre', permisoCompra: null, permisoVentaEmpresa: null },
  { tipo: 'Plástico PET', nivelPermiso: 'libre', permisoCompra: null, permisoVentaEmpresa: null },
  { tipo: 'Tapas plásticas', nivelPermiso: 'libre', permisoCompra: null, permisoVentaEmpresa: null },
  { tipo: 'Vidrio', nivelPermiso: 'libre', permisoCompra: null, permisoVentaEmpresa: null },
  { tipo: 'Aluminio', nivelPermiso: 'libre', permisoCompra: null, permisoVentaEmpresa: null },
  { tipo: 'Chatarra (metal)', nivelPermiso: 'libre', permisoCompra: null, permisoVentaEmpresa: null },
  { tipo: 'Cobre', nivelPermiso: 'libre', permisoCompra: null, permisoVentaEmpresa: null },
  { tipo: 'Aparato para reutilizar', nivelPermiso: 'libre', permisoCompra: null, permisoVentaEmpresa: null },
  { tipo: 'Electrónicos', nivelPermiso: 'verificado', permisoCompra: 'registro_gestor_raee', permisoVentaEmpresa: null },
  { tipo: 'Aceite de cocina usado', nivelPermiso: 'verificado', permisoCompra: 'inscripcion_gestor_acu', permisoVentaEmpresa: 'inscripcion_generador_acu' },
  { tipo: 'Aceite de motor usado', nivelPermiso: 'recoleccion', permisoCompra: 'permiso_acopiador_aceite_usado', permisoVentaEmpresa: null },
  { tipo: 'Residuos hospitalarios', nivelPermiso: 'recoleccion', permisoCompra: 'licencia_ambiental', permisoVentaEmpresa: 'registro_generador_respel' },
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
