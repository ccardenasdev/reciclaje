export const KILOS_POR_BOLSA = 3
// Igual que en el backend: ninguna oferta puede bajar del 70 % del precio de referencia.
export const PORCENTAJE_MINIMO = 0.7

export function buscarTipo(precios, tipo) {
  return precios.find((p) => p.tipo === tipo)
}

export function aKilos(cantidad, unidad) {
  const numero = Number(cantidad) || 0
  if (unidad === 'bolsas') return numero * KILOS_POR_BOLSA
  return numero
}

export function calcularPrecio(precios, publicacion) {
  const info = buscarTipo(precios, publicacion.tipo)
  if (!info || info.categoria !== 'material') return null
  return Math.round(aKilos(publicacion.cantidad, publicacion.unidad) * info.precioKilo)
}

export function calcularMinimo(precios, publicacion) {
  const estimado = calcularPrecio(precios, publicacion)
  return estimado === null ? 0 : Math.round(estimado * PORCENTAJE_MINIMO)
}

export function precioPedidoDe(precios, publicacion) {
  return publicacion.precioPedido || calcularPrecio(precios, publicacion)
}

export const redondearCien = (valor) => Math.max(0, Math.round(valor / 100) * 100)

export function formatoPesos(valor) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(valor)
}

export function mejorOferta(ofertas = []) {
  if (!ofertas.length) return null
  return ofertas.reduce((mejor, o) => (o.precio > mejor.precio ? o : mejor))
}

export function textoCantidad(cantidad, unidad) {
  const singular = { bolsas: 'bolsa', unidades: 'unidad' }
  if (Number(cantidad) === 1 && singular[unidad]) return `1 ${singular[unidad]}`
  return `${cantidad} ${unidad}`
}
