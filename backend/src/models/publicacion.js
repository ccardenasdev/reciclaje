import mongoose from 'mongoose'
import { TIPOS, modalidadDe, precioEstimado, precioMinimo } from '../data/materiales.js'

export { TIPOS }

const ofertaSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    compradorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', default: null },
    comprador: { type: String, required: [true, 'comprador es obligatorio'], trim: true },
    precio: { type: Number, default: 0, min: [0, 'el precio no puede ser negativo'] },
    fechaPropuesta: { type: Date, default: null },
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
    unidad: { type: String, enum: { values: ['kg', 'bolsas', 'unidades', 'litros'], message: 'unidad no válida' }, default: 'kg' },
    barrio: { type: String, required: [true, 'barrio es obligatorio'], trim: true },
    vendedorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', default: null },
    vendedor: { type: String, required: [true, 'vendedor es obligatorio'], trim: true },
    telefono: { type: String, required: [true, 'telefono es obligatorio'], match: [/^3\d{9}$/, 'telefono debe tener 10 dígitos y empezar por 3'] },
    correo: { type: String, trim: true, lowercase: true, default: '', match: [/^$|^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'correo no válido'] },
    foto: { type: String, default: '' },
    activo: { type: Boolean, default: true },
    estado: { type: String, enum: ['disponible', 'vendido'], default: 'disponible' },
    modalidad: { type: String, enum: ['venta', 'recoleccion'], default: 'venta' },
    precioPedido: { type: Number, default: 0, min: [0, 'el precio no puede ser negativo'] },
    precioMinimo: { type: Number, default: 0 },
    ofertas: { type: [ofertaSchema], default: [] },
    ofertaElegida: { type: ofertaSchema, default: null },
  },
  { timestamps: true, toJSON: { virtuals: true, versionKey: false } },
)

publicacionSchema.pre('validate', function () {
  // La modalidad sale del material: el cliente no la puede elegir.
  this.modalidad = modalidadDe(this.tipo)
  // El mínimo lo calcula el servidor con la tabla de referencia: el vendedor no lo puede bajar.
  this.precioMinimo = this.modalidad === 'recoleccion' ? 0 : precioMinimo(this.tipo, this.cantidad, this.unidad)
  if (this.modalidad === 'recoleccion') this.precioPedido = 0
  else if (!this.precioPedido) this.precioPedido = precioEstimado(this.tipo, this.cantidad, this.unidad) ?? 0
  if (this.precioPedido && this.precioPedido < this.precioMinimo) {
    this.invalidate('precioPedido', `precioPedido no puede ser menor al mínimo (${this.precioMinimo})`)
  }
  if (this.estado === 'vendido' && !this.ofertaElegida) {
    this.invalidate('ofertaElegida', 'ofertaElegida es obligatoria cuando la publicación está vendida')
  }
})

export const Publicacion = mongoose.model('Publicacion', publicacionSchema, 'publicaciones')
