export const CAPAS_HERO = [
  { nombre: 'Cartón', forma: 'placa', color: '#c8955a', icono: '📦' },
  { nombre: 'Papel', forma: 'placa', color: '#f3ead7', icono: '📄' },
  { nombre: 'PET', forma: 'placa', color: '#2ed3b7', icono: '🧴' },
  { nombre: 'Aluminio', forma: 'placa', color: '#b8c4cc', icono: '🥫' },
  { nombre: 'Vidrio', forma: 'placa', color: '#7cff6b', icono: '🍾' },
]

export const SECCIONES = [
  {
    clave: 'cuaderno',
    etiqueta: '📓 Cuaderno',
    titulo: 'Un cuaderno tiene tres materiales.',
    texto: 'La pasta plastificada, las hojas y el espiral van por caminos distintos. Separados valen más.',
    fondo: '#f3ead7',
    tinta: '#1e2a22',
    hoja: 'Papel de archivo',
    capas: [
      { nombre: 'Pasta plastificada', forma: 'placa', color: '#2e6bd8' },
      { nombre: 'Hojas', forma: 'hojas', color: '#ffffff' },
      { nombre: 'Espiral (chatarra)', forma: 'espiral', color: '#9aa5ad' },
      { nombre: 'Contraportada', forma: 'placa', color: '#2e6bd8' },
    ],
    botones: [
      { texto: 'Publicar papel', tipo: 'Papel de archivo' },
      { texto: 'Publicar chatarra', tipo: 'Chatarra (metal)' },
    ],
  },
  {
    clave: 'pet',
    etiqueta: '🧴 Botella PET',
    titulo: 'Botella, etiqueta y tapa.',
    texto: 'Cada parte es un plástico diferente. La tapa se vende aparte y la etiqueta se quita.',
    fondo: '#0f6e63',
    tinta: '#eafbef',
    hoja: 'Plástico PET',
    capas: [
      { nombre: 'Botella PET', forma: 'botella', color: '#9ff3e4' },
      { nombre: 'Etiqueta', forma: 'banda', color: '#ffc94d' },
      { nombre: 'Tapa', forma: 'tapa', color: '#2e6bd8' },
    ],
    botones: [
      { texto: 'Publicar PET', tipo: 'Plástico PET' },
      { texto: 'Publicar tapas', tipo: 'Tapas plásticas' },
    ],
  },
  {
    clave: 'electronicos',
    etiqueta: '💻 Aparatos eléctricos',
    titulo: 'Por dentro hay metales valiosos.',
    texto: 'Carcasa, tarjeta y cubierta: no lo desarmes en casa. Si funciona, publícalo para reutilizar.',
    fondo: '#2a1745',
    tinta: '#f1e8ff',
    hoja: 'Electrónicos',
    capas: [
      { nombre: 'Cubierta', forma: 'placa', color: '#3b2a5c' },
      { nombre: 'Tarjeta electrónica', forma: 'tarjeta', color: '#1f8a4c' },
      { nombre: 'Carcasa', forma: 'placa', color: '#6b5b8c' },
    ],
    botones: [
      { texto: 'Publicar electrónicos', tipo: 'Electrónicos' },
      { texto: 'Publicar aparato que funciona', tipo: 'Aparato para reutilizar' },
    ],
  },
  {
    clave: 'aceites',
    etiqueta: '🫗 Aceites',
    titulo: 'Una gota contamina mucha agua.',
    texto: 'El aceite de cocina se vende a gestores inscritos. El de motor se entrega por recolección.',
    fondo: '#4a2c05',
    tinta: '#fff3d6',
    hoja: 'Aceite de cocina usado',
    capas: [
      { nombre: 'Tapa', forma: 'tapa', color: '#ffc94d' },
      { nombre: 'Aceite usado', forma: 'liquido', color: '#d99a1e' },
      { nombre: 'Botella plástica', forma: 'botella', color: '#f5deb3' },
    ],
    botones: [
      { texto: 'Publicar aceite de cocina', tipo: 'Aceite de cocina usado' },
      { texto: 'Solicitar recolección de aceite de motor', tipo: 'Aceite de motor usado' },
    ],
  },
  {
    clave: 'hospitalarios',
    etiqueta: '🏥 Residuos hospitalarios',
    titulo: 'Esto no se vende: se entrega seguro.',
    texto: 'Agujas al guardián rojo y gasas en bolsa roja. Solo los recibe un gestor con licencia ambiental.',
    fondo: '#4a0b12',
    tinta: '#ffe8ea',
    hoja: 'Residuos hospitalarios',
    capas: [
      { nombre: 'Tapa del guardián', forma: 'tapa', color: '#ff4d5e' },
      { nombre: 'Agujas y lancetas', forma: 'agujas', color: '#d9d9d9' },
      { nombre: 'Guardián rojo', forma: 'guardian', color: '#e11d2e' },
    ],
    botones: [{ texto: 'Solicitar recolección', tipo: 'Residuos hospitalarios' }],
  },
]
