export const PREPARACION = [
  {
    clave: 'cuaderno',
    titulo: 'Cuaderno',
    icono: '📓',
    materiales: ['Papel de archivo'],
    pasos: [
      'Quita la pasta si es plastificada.',
      'Saca el espiral, los ganchos y la cinta: el metal va como chatarra.',
      'Hojas limpias y secas, en bolsa blanca.',
    ],
  },
  {
    clave: 'pet',
    titulo: 'Botella PET',
    icono: '🧴',
    materiales: ['Plástico PET', 'Tapas plásticas'],
    pasos: ['Separa la tapa.', 'Quita la etiqueta.', 'Enjuágala y aplástala.'],
  },
  {
    clave: 'electronicos',
    titulo: 'Electrónicos',
    icono: '💻',
    materiales: ['Electrónicos', 'Aparato para reutilizar'],
    pasos: [
      'No lo desarmes en casa.',
      'Si todavía funciona, publícalo como "Aparato para reutilizar".',
    ],
  },
  {
    clave: 'aceite-cocina',
    titulo: 'Aceite de cocina',
    icono: '🫗',
    materiales: ['Aceite de cocina usado'],
    pasos: ['Déjalo enfriar.', 'Guárdalo en una botella plástica bien cerrada.', 'Nunca lo botes por el desagüe.'],
  },
  {
    clave: 'aceite-motor',
    titulo: 'Aceite de motor',
    icono: '🛢️',
    materiales: ['Aceite de motor usado'],
    pasos: ['Guárdalo en un recipiente cerrado.', 'No lo mezcles con otras cosas.'],
  },
  {
    clave: 'hospitalarios',
    titulo: 'Residuos hospitalarios',
    icono: '🏥',
    materiales: ['Residuos hospitalarios'],
    pasos: [
      'Agujas y lancetas al guardián rojo, sin taparlas ni doblarlas.',
      'Gasas con sangre en bolsa roja.',
      'Nunca en la bolsa blanca.',
    ],
  },
]

export const preparacionDe = (tipo) => PREPARACION.find((p) => p.materiales.includes(tipo))

export const COLORES_BOLSA = [
  { color: 'Blanca', clase: 'bolsa-blanca', texto: 'Aprovechables: plástico, cartón, papel, vidrio y metales, limpios y secos.' },
  { color: 'Negra', clase: 'bolsa-negra', texto: 'No aprovechables: papel higiénico, servilletas, papeles sucios.' },
  { color: 'Verde', clase: 'bolsa-verde', texto: 'Orgánicos aprovechables: restos de comida y residuos de jardín.' },
]
