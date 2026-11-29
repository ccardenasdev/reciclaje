import { Publicacion } from '../models/publicacion.js'

const KILOS_POR_BOLSA = 3

export const NIVELES_RECICLAJE = [
  { nombre: 'Bronce', desde: 0 },
  { nombre: 'Plata', desde: 50 },
  { nombre: 'Oro', desde: 200 },
]

function aKilos(cantidad, unidad) {
  if (unidad === 'kg') return cantidad
  if (unidad === 'bolsas') return cantidad * KILOS_POR_BOLSA
  return 0
}

export function nivelPorKilos(kilos) {
  const indice = NIVELES_RECICLAJE.findLastIndex((n) => kilos >= n.desde)
  const actual = NIVELES_RECICLAJE[indice]
  const siguiente = NIVELES_RECICLAJE[indice + 1] ?? null
  const progreso = siguiente ? (kilos - actual.desde) / (siguiente.desde - actual.desde) : 1
  return { nivel: actual.nombre, siguiente: siguiente?.nombre ?? null, faltan: siguiente ? siguiente.desde - kilos : 0, progreso }
}

export async function resumen(usuario) {
  const mias = await Publicacion.find({ vendedorId: usuario.id, activo: true })
  const cerradas = mias.filter((p) => p.estado === 'vendido')

  const kilosVendidos = cerradas.reduce((total, p) => total + aKilos(p.cantidad, p.unidad), 0)
  const litrosEntregados = cerradas.filter((p) => p.unidad === 'litros').reduce((total, p) => total + p.cantidad, 0)
  const totalGanado = cerradas
    .filter((p) => p.modalidad === 'venta')
    .reduce((total, p) => total + (p.ofertaElegida?.precio ?? 0), 0)
  const ofertasNuevas = mias.filter((p) => p.estado === 'disponible').reduce((total, p) => total + p.ofertas.length, 0)

  return {
    kilosVendidos: Math.round(kilosVendidos * 10) / 10,
    litrosEntregados,
    totalGanado,
    ofertasNuevas,
    // TODO factor CO2: no hay un factor confiable por material, así que no se inventa la cifra.
    co2Evitado: null,
    publicacionesActivas: mias.filter((p) => p.estado === 'disponible').length,
    publicacionesCerradas: cerradas.length,
    ...nivelPorKilos(kilosVendidos),
  }
}
