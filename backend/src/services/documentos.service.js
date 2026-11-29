import { PERMISOS_GESTOR } from '../data/documentos.js'
import { Documento } from '../models/documento.js'
import { Usuario } from '../models/usuario.js'

const DATOS_USUARIO = 'nombre correo telefono barrio tipoPersona razonSocial nit nivelVerificacion estadoVerificacion'

export function subir(usuario, { tipo, archivo, nombreArchivo }) {
  return Documento.create({ usuarioId: usuario.id, tipo, archivo, nombreArchivo })
}

export function deUsuario(usuarioId) {
  return Documento.find({ usuarioId }).sort({ createdAt: -1 })
}

export function listar({ estado } = {}) {
  const filtro = {}
  if (estado) filtro.estado = { $in: String(estado).split(',') }
  return Documento.find(filtro)
    .sort({ fechaRevision: -1, createdAt: 1 })
    .populate('usuarioId', DATOS_USUARIO)
    .populate('revisadoPor', 'nombre')
}

export function conArchivo(id) {
  return Documento.findById(id).select('+archivo').populate('usuarioId', DATOS_USUARIO)
}

export async function revisar(documento, admin, { estado, notaAdmin }) {
  documento.estado = estado
  documento.notaAdmin = notaAdmin ?? ''
  documento.revisadoPor = admin.id
  documento.fechaRevision = new Date()
  await documento.save()
  await recalcularNivel(documento.usuarioId._id ?? documento.usuarioId)
  return documento
}

// El nivel y los permisos se calculan solo con documentos aprobados por un admin.
export async function recalcularNivel(usuarioId) {
  const documentos = await Documento.find({ usuarioId }).select('tipo estado')
  const aprobados = [...new Set(documentos.filter((d) => d.estado === 'aprobado').map((d) => d.tipo))]
  const tiene = (tipo) => aprobados.includes(tipo)

  let nivelVerificacion = 'basico'
  if (tiene('cedula') && tiene('rut')) {
    nivelVerificacion = PERMISOS_GESTOR.some(tiene) ? 'gestor_licenciado' : 'verificado'
  }

  let estadoVerificacion = 'sin_documentos'
  if (documentos.some((d) => d.estado === 'pendiente')) estadoVerificacion = 'pendiente'
  else if (aprobados.length) estadoVerificacion = 'aprobado'
  else if (documentos.some((d) => d.estado === 'rechazado')) estadoVerificacion = 'rechazado'

  return Usuario.findByIdAndUpdate(usuarioId, { nivelVerificacion, estadoVerificacion, permisos: aprobados }, { new: true })
}
