import mongoose from 'mongoose'

export const TIPOS = [
  'Cartón', 'Papel de archivo', 'Plástico PET', 'Tapas plásticas', 'Vidrio', 'Aluminio',
  'Chatarra (metal)', 'Cobre', 'Electrónicos', 'Residuos hospitalarios', 'Aparato para reutilizar',
]

const ofertaSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    compradorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', default: null },
    comprador: { type: String, required: [true, 'comprador es obligatorio'], trim: true },
    precio: { type: Number, required: [true, 'precio es obligatorio'], min: [1, 'el precio debe ser mayor a 0'] },
    recoge: { type: Boolean, default: true },
    verificado: { type: Boolean, default: false },
  },
  { _id: false },
)

const publicacionSchema = new mongoose.Schema(
  {
    tipo: { type: String, required: [true, 'tipo es obligatorio'], enum: { values: TIPOS, message: 'tipo no válido' } },
    titulo: { type: String, required: [true, 'titulo es obligatorio'], trim: true, minlength: [4, 'titulo debe tener al menos 4 letras'] },
    cantidad: { type: Number, required: [true, 'cantidad es obligatoria'], min: [0.01, 'cantidad debe ser mayor a 0'] },
    unidad: { type: String, enum: { values: ['kg', 'bolsas', 'unidades'], message: 'unidad no válida' }, default: 'kg' },
    barrio: { type: String, required: [true, 'barrio es obligatorio'], trim: true },
    vendedorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', default: null },
    vendedor: { type: String, required: [true, 'vendedor es obligatorio'], trim: true },
    telefono: { type: String, required: [true, 'telefono es obligatorio'], match: [/^3\d{9}$/, 'telefono debe tener 10 dígitos y empezar por 3'] },
    correo: { type: String, trim: true, lowercase: true, default: '', match: [/^$|^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'correo no válido'] },
    foto: { type: String, default: '' },
    activo: { type: Boolean, default: true },
    estado: { type: String, enum: ['disponible', 'vendido'], default: 'disponible' },
    ofertas: { type: [ofertaSchema], default: [] },
    ofertaElegida: { type: ofertaSchema, default: null },
  },
  { timestamps: true, toJSON: { virtuals: true, versionKey: false } },
)

publicacionSchema.pre('validate', function () {
  if (this.estado === 'vendido' && !this.ofertaElegida) {
    this.invalidate('ofertaElegida', 'ofertaElegida es obligatoria cuando la publicación está vendida')
  }
})

export const Publicacion = mongoose.model('Publicacion', publicacionSchema, 'publicaciones')
