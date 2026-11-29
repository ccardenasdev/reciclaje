export const TIPOS_DOCUMENTO = [
  'cedula',
  'rut',
  'licencia_ambiental',
  'registro_gestor_raee',
  'inscripcion_gestor_acu',
  'inscripcion_generador_acu',
  'registro_generador_respel',
  'permiso_acopiador_aceite_usado',
]

// Cualquiera de estos, junto con cédula y RUT, convierte a la persona en gestor licenciado.
export const PERMISOS_GESTOR = [
  'licencia_ambiental',
  'registro_gestor_raee',
  'inscripcion_gestor_acu',
  'permiso_acopiador_aceite_usado',
]

export const TIPOS_ARCHIVO = ['image/jpeg', 'image/png', 'application/pdf']
export const MAX_BYTES = 2 * 1024 * 1024
