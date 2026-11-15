// utils/precio.js
// Funciones para calcular el precio estimado de una publicación.

// Peso aproximado de una bolsa grande de reciclaje (en kg).
export const KILOS_POR_BOLSA = 3

// Busca la información de un tipo de material en la tabla de precios.
export function buscarTipo(precios, tipo) {
  return precios.find((p) => p.tipo === tipo)
}

// Convierte la cantidad a kilos según la unidad que eligió el vendedor.
export function aKilos(cantidad, unidad) {
  const numero = Number(cantidad) || 0
  if (unidad === 'bolsas') return numero * KILOS_POR_BOLSA
  return numero
}

// Calcula el precio estimado. Devuelve null cuando no aplica precio por kilo
// (aparatos para reutilizar y materiales especiales: ahí los compradores ofertan directo).
export function calcularPrecio(precios, publicacion) {
  const info = buscarTipo(precios, publicacion.tipo)
  if (!info || info.categoria !== 'material') return null
  return Math.round(aKilos(publicacion.cantidad, publicacion.unidad) * info.precioKilo)
}

// Formato de pesos colombianos: $ 16.000
export function formatoPesos(valor) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(valor)
}

// La mejor oferta es la de precio más alto.
export function mejorOferta(ofertas = []) {
  if (!ofertas.length) return null
  return ofertas.reduce((mejor, o) => (o.precio > mejor.precio ? o : mejor))
}

// "1 unidad", "3 unidades", "1 bolsa"... para que se lea bien.
export function textoCantidad(cantidad, unidad) {
  const singular = { bolsas: 'bolsa', unidades: 'unidad' }
  if (Number(cantidad) === 1 && singular[unidad]) return `1 ${singular[unidad]}`
  return `${cantidad} ${unidad}`
}
