import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

import { MATERIALES, modalidadDe, precioEstimado, precioMinimo, puedeComprar, puedeVender } from '../data/materiales.js'

const persona = (permisos = []) => ({ tipoPersona: 'natural', permisos })
const empresa = (permisos = []) => ({ tipoPersona: 'empresa', permisos })

const LIBRES = [
  'Cartón', 'Papel de archivo', 'Plástico PET', 'Tapas plásticas', 'Vidrio', 'Aluminio',
  'Chatarra (metal)', 'Cobre', 'Aparato para reutilizar',
]

test('sin sesión no se puede vender ni comprar nada', () => {
  for (const { tipo } of MATERIALES) {
    assert.equal(puedeVender(null, tipo).permitido, false)
    assert.equal(puedeComprar(null, tipo).permitido, false)
  }
})

test('material que no existe se rechaza', () => {
  assert.equal(puedeVender(persona(), 'Uranio').permitido, false)
  assert.equal(puedeComprar(persona(), 'Uranio').permitido, false)
})

test('materiales libres: cualquier usuario con sesión vende y compra', () => {
  for (const tipo of LIBRES) {
    for (const usuario of [persona(), empresa()]) {
      assert.equal(puedeVender(usuario, tipo).permitido, true, `vender ${tipo}`)
      assert.equal(puedeComprar(usuario, tipo).permitido, true, `comprar ${tipo}`)
    }
    assert.equal(modalidadDe(tipo), 'venta')
  }
})

test('Electrónicos: vende cualquiera, compra solo quien tiene registro de gestor RAEE', () => {
  assert.equal(puedeVender(persona(), 'Electrónicos').permitido, true)
  assert.equal(puedeVender(empresa(), 'Electrónicos').permitido, true)
  const sinPermiso = puedeComprar(persona(['cedula', 'rut']), 'Electrónicos')
  assert.equal(sinPermiso.permitido, false)
  assert.equal(sinPermiso.falta, 'registro_gestor_raee')
  assert.equal(puedeComprar(persona(['registro_gestor_raee']), 'Electrónicos').permitido, true)
  assert.equal(puedeComprar(persona(['licencia_ambiental']), 'Electrónicos').permitido, false)
  assert.equal(modalidadDe('Electrónicos'), 'venta')
})

test('Aceite de cocina: hogares venden libre, empresas necesitan inscripción de generador', () => {
  assert.equal(puedeVender(persona(), 'Aceite de cocina usado').permitido, true)
  const empresaSin = puedeVender(empresa(), 'Aceite de cocina usado')
  assert.equal(empresaSin.permitido, false)
  assert.equal(empresaSin.falta, 'inscripcion_generador_acu')
  assert.equal(puedeVender(empresa(['inscripcion_generador_acu']), 'Aceite de cocina usado').permitido, true)
})

test('Aceite de cocina: compra solo el gestor ACU inscrito', () => {
  assert.equal(puedeComprar(persona(), 'Aceite de cocina usado').falta, 'inscripcion_gestor_acu')
  assert.equal(puedeComprar(empresa(['inscripcion_generador_acu']), 'Aceite de cocina usado').permitido, false)
  assert.equal(puedeComprar(empresa(['inscripcion_gestor_acu']), 'Aceite de cocina usado').permitido, true)
})

test('Aceite de motor: recolección, la acepta solo el acopiador con permiso', () => {
  assert.equal(modalidadDe('Aceite de motor usado'), 'recoleccion')
  assert.equal(puedeVender(persona(), 'Aceite de motor usado').permitido, true)
  assert.equal(puedeVender(empresa(), 'Aceite de motor usado').permitido, true)
  const sin = puedeComprar(empresa(['registro_gestor_raee']), 'Aceite de motor usado')
  assert.equal(sin.permitido, false)
  assert.equal(sin.falta, 'permiso_acopiador_aceite_usado')
  assert.match(sin.mensaje, /aceptar la recolección/)
  assert.equal(puedeComprar(empresa(['permiso_acopiador_aceite_usado']), 'Aceite de motor usado').permitido, true)
})

test('Residuos hospitalarios: empresa necesita RESPEL y solo los recibe quien tiene licencia ambiental', () => {
  assert.equal(modalidadDe('Residuos hospitalarios'), 'recoleccion')
  assert.equal(puedeVender(persona(), 'Residuos hospitalarios').permitido, true)
  assert.equal(puedeVender(empresa(), 'Residuos hospitalarios').falta, 'registro_generador_respel')
  assert.equal(puedeVender(empresa(['registro_generador_respel']), 'Residuos hospitalarios').permitido, true)
  assert.equal(puedeComprar(persona(['registro_gestor_raee']), 'Residuos hospitalarios').falta, 'licencia_ambiental')
  assert.equal(puedeComprar(empresa(['licencia_ambiental']), 'Residuos hospitalarios').permitido, true)
})

test('precios.json del frontend coincide con materiales.js del backend', async () => {
  const ruta = new URL('../../../public/data/precios.json', import.meta.url)
  const precios = JSON.parse(await readFile(ruta, 'utf-8'))
  assert.deepEqual(
    precios.map(({ tipo, precioKilo, nivelPermiso, permisoCompra, permisoVentaEmpresa }) => ({ tipo, precioKilo, nivelPermiso, permisoCompra, permisoVentaEmpresa })),
    MATERIALES,
  )
})

test('nivel de reciclaje por kilos: Bronce, Plata y Oro', async () => {
  const { nivelPorKilos } = await import('../services/panel.service.js')
  assert.equal(nivelPorKilos(0).nivel, 'Bronce')
  assert.equal(nivelPorKilos(25).progreso, 0.5)
  assert.equal(nivelPorKilos(50).nivel, 'Plata')
  assert.equal(nivelPorKilos(199).siguiente, 'Oro')
  assert.equal(nivelPorKilos(500).nivel, 'Oro')
  assert.equal(nivelPorKilos(500).progreso, 1)
})

test('precio estimado y mínimo (70 %) como en las apps de transporte', () => {
  assert.equal(precioEstimado('Cartón', 10, 'kg'), 4500)
  assert.equal(precioMinimo('Cartón', 10, 'kg'), 3150)
  assert.equal(precioEstimado('Plástico PET', 2, 'bolsas'), 7200)
  assert.equal(precioEstimado('Electrónicos', 5, 'kg'), null)
  assert.equal(precioMinimo('Electrónicos', 5, 'kg'), 0)
})
