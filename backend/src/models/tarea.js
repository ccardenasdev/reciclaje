import mongoose from 'mongoose'

// Valores permitidos para categoria (una sola fuente de verdad, igual que CATEGORIAS en el ejemplo de clase).
export const CATEGORIAS = ['Importante', 'Urgente', 'Prioridad']

// "urgente", "URGENTE" o " urgente " -> "Urgente" (antes de validar el enum)
const normalizarCategoria = (v) => {
  if (typeof v !== 'string') return v
  const t = v.trim().toLowerCase()
  return t.charAt(0).toUpperCase() + t.slice(1)
}

const tareaSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: [true, 'titulo es obligatorio'],
      trim: true,
      minlength: [3, 'titulo debe tener al menos 3 letras'],
      maxlength: [100, 'titulo no puede superar 100 caracteres'],
    },
    descripcion: { type: String, trim: true, maxlength: [500, 'descripcion no puede superar 500 caracteres'], default: '' },
    categoria: {
      type: String,
      enum: { values: CATEGORIAS, message: 'categoria debe ser: ' + CATEGORIAS.join(', ') },
      default: 'Importante',
      set: normalizarCategoria,
    },
    // Verdadero / falso: ¿la tarea ya se hizo?
    completada: { type: Boolean, default: false },
  },
  { timestamps: true, toJSON: { virtuals: true, versionKey: false } },
)

export const Tarea = mongoose.model('Tarea', tareaSchema, 'tareas')
