import mongoose from 'mongoose'

const tareaSchema = new mongoose.Schema(
  {
    titulo: { type: String, required: [true, 'titulo es obligatorio'], trim: true, minlength: [3, 'titulo debe tener al menos 3 letras'] },
    descripcion: { type: String, trim: true, default: '' },
    // Verdadero / falso: ¿la tarea ya se hizo?
    completada: { type: Boolean, default: false },
  },
  { timestamps: true, toJSON: { virtuals: true, versionKey: false } },
)

export const Tarea = mongoose.model('Tarea', tareaSchema, 'tareas')
