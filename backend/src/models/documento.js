import mongoose from 'mongoose'
import { MAX_BYTES, TIPOS_ARCHIVO, TIPOS_DOCUMENTO } from '../data/documentos.js'

const PREFIJO = /^data:([a-z]+\/[a-z.+-]+);base64,/

// Se revisa el prefijo del dataURL y el tamaño real decodificado, no lo que diga el cliente.
function validarArchivo(valor) {
  const tipo = PREFIJO.exec(valor ?? '')?.[1]
  if (!TIPOS_ARCHIVO.includes(tipo)) return false
  const base64 = valor.slice(valor.indexOf(',') + 1)
  return Buffer.byteLength(base64, 'base64') <= MAX_BYTES
}

const documentoSchema = new mongoose.Schema(
  {
    usuarioId: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true, index: true },
    tipo: { type: String, required: [true, 'tipo es obligatorio'], enum: { values: TIPOS_DOCUMENTO, message: 'tipo de documento no válido' } },
    archivo: {
      type: String,
      required: [true, 'archivo es obligatorio'],
      select: false,
      validate: { validator: validarArchivo, message: 'el archivo debe ser JPG, PNG o PDF de máximo 2 MB' },
    },
    tipoArchivo: { type: String, default: '' },
    nombreArchivo: { type: String, trim: true, default: '' },
    estado: { type: String, enum: ['pendiente', 'aprobado', 'rechazado'], default: 'pendiente', index: true },
    notaAdmin: { type: String, trim: true, default: '' },
    revisadoPor: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', default: null },
    fechaRevision: { type: Date, default: null },
  },
  { timestamps: true, toJSON: { virtuals: true, versionKey: false } },
)

documentoSchema.pre('validate', function () {
  if (this.archivo) this.tipoArchivo = PREFIJO.exec(this.archivo)?.[1] ?? ''
  if (this.estado === 'rechazado' && !this.notaAdmin) {
    this.invalidate('notaAdmin', 'la nota es obligatoria al rechazar un documento')
  }
})

export const Documento = mongoose.model('Documento', documentoSchema, 'documentos')
