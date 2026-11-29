import mongoose from 'mongoose'

export const ROLES = ['vendedor', 'comprador', 'admin']
export const NIVELES = ['basico', 'verificado', 'gestor_licenciado']
export const ESTADOS_VERIFICACION = ['sin_documentos', 'pendiente', 'aprobado', 'rechazado']

const usuarioSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: [true, 'nombre es obligatorio'], trim: true, minlength: [2, 'nombre debe tener al menos 2 letras'] },
    correo: {
      type: String,
      required: [true, 'correo es obligatorio'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'correo no válido'],
    },
    // select: false para que ninguna consulta la traiga por accidente; solo el login la pide.
    contrasena: { type: String, required: true, select: false },
    telefono: { type: String, trim: true, match: [/^3\d{9}$/, 'telefono debe tener 10 dígitos y empezar por 3'] },
    barrio: { type: String, trim: true, default: '' },
    tipoPersona: { type: String, enum: { values: ['natural', 'empresa'], message: 'tipoPersona no válido' }, default: 'natural' },
    razonSocial: { type: String, trim: true, default: '' },
    nit: { type: String, trim: true, default: '' },
    roles: {
      type: [{ type: String, enum: { values: ROLES, message: 'rol no válido' } }],
      validate: { validator: (r) => r.length > 0, message: 'elige al menos un rol' },
      default: ['vendedor', 'comprador'],
    },
    nivelVerificacion: { type: String, enum: NIVELES, default: 'basico' },
    estadoVerificacion: { type: String, enum: ESTADOS_VERIFICACION, default: 'sin_documentos' },
    permisos: { type: [String], default: [] },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform: (doc, ret) => {
        delete ret.contrasena
        return ret
      },
    },
  },
)

usuarioSchema.pre('validate', function () {
  if (this.roles.includes('vendedor') && !this.telefono) this.invalidate('telefono', 'telefono es obligatorio para vender')
  if (this.tipoPersona === 'empresa') {
    if (!this.razonSocial) this.invalidate('razonSocial', 'razonSocial es obligatoria para empresas')
    if (!this.nit) this.invalidate('nit', 'nit es obligatorio para empresas')
  }
})

export const Usuario = mongoose.model('Usuario', usuarioSchema, 'usuarios')
