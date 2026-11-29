export const TIPOS_PERMITIDOS = ['image/jpeg', 'image/png', 'application/pdf']
export const MAX_BYTES = 2 * 1024 * 1024

export function leerArchivo(archivo) {
  return new Promise((resolve, reject) => {
    if (!TIPOS_PERMITIDOS.includes(archivo.type)) return reject(new Error('Solo se aceptan JPG, PNG o PDF'))
    if (archivo.size > MAX_BYTES) return reject(new Error('El archivo pesa más de 2 MB'))
    const lector = new FileReader()
    lector.onload = () => resolve(lector.result)
    lector.onerror = () => reject(new Error('No se pudo leer el archivo'))
    lector.readAsDataURL(archivo)
  })
}

export const esPdf = (dataUrl = '') => dataUrl.startsWith('data:application/pdf')
