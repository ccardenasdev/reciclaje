export const DOCUMENTOS = [
  { tipo: 'cedula', nombre: 'Cédula', para: 'Confirma que eres una persona real. Es el primer paso para todo.' },
  { tipo: 'rut', nombre: 'RUT', para: 'Junto con la cédula te da el nivel "verificado".' },
  { tipo: 'licencia_ambiental', nombre: 'Licencia ambiental', para: 'Gestores de residuos peligrosos: permite recibir residuos hospitalarios.' },
  { tipo: 'registro_gestor_raee', nombre: 'Registro de gestor RAEE', para: 'Permite comprar electrónicos dañados (RAEE).' },
  { tipo: 'inscripcion_gestor_acu', nombre: 'Inscripción de gestor ACU', para: 'Permite comprar aceite de cocina usado.' },
  { tipo: 'inscripcion_generador_acu', nombre: 'Inscripción de generador ACU', para: 'Restaurantes y negocios que venden aceite de cocina usado.' },
  { tipo: 'registro_generador_respel', nombre: 'Registro de generador RESPEL', para: 'Consultorios o clínicas que entregan residuos peligrosos.' },
  { tipo: 'permiso_acopiador_aceite_usado', nombre: 'Permiso de acopiador de aceite usado', para: 'Permite recoger aceite de motor usado.' },
]

export const nombreDocumento = (tipo) => DOCUMENTOS.find((d) => d.tipo === tipo)?.nombre ?? tipo

export const ESTADO_DOCUMENTO = {
  aprobado: { texto: 'Aprobado', color: 'success' },
  pendiente: { texto: 'En revisión', color: 'warning' },
  rechazado: { texto: 'Rechazado', color: 'error' },
}

export const NIVEL = {
  basico: 'Básico',
  verificado: 'Verificado',
  gestor_licenciado: 'Gestor licenciado',
}

export const ENLACES_GESTORES = [
  { texto: 'Área Metropolitana del Valle de Aburrá', url: 'https://www.metropol.gov.co' },
  { texto: 'Corantioquia', url: 'https://www.corantioquia.gov.co' },
]
