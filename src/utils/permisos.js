import { buscarTipo } from './precio'

export const NOMBRE_PERMISO = {
  registro_gestor_raee: 'Registro de gestor RAEE',
  inscripcion_gestor_acu: 'Inscripción de gestor de aceite de cocina usado',
  inscripcion_generador_acu: 'Inscripción de generador de aceite de cocina usado',
  permiso_acopiador_aceite_usado: 'Permiso de acopiador de aceite usado',
  licencia_ambiental: 'Licencia ambiental',
  registro_generador_respel: 'Registro de generador de residuos peligrosos (RESPEL)',
}

export const NIVEL_PERMISO = {
  libre: { texto: 'Libre', color: 'success' },
  verificado: { texto: 'Solo verificados', color: 'warning' },
  recoleccion: { texto: 'Solo recolección', color: 'error' },
}

export const esRecoleccion = (precios, tipo) => buscarTipo(precios, tipo)?.nivelPermiso === 'recoleccion'

// Copia de las reglas del backend, solo para avisar antes de enviar: quien decide de verdad es la API.
export function faltaParaVender(precios, usuario, tipo) {
  const material = buscarTipo(precios, tipo)
  const falta = usuario?.tipoPersona === 'empresa' ? material?.permisoVentaEmpresa : null
  return falta && !usuario?.permisos?.includes(falta) ? falta : null
}

export function faltaParaComprar(precios, usuario, tipo) {
  const falta = buscarTipo(precios, tipo)?.permisoCompra
  return falta && !usuario?.permisos?.includes(falta) ? falta : null
}
