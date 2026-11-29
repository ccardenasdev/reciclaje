import * as service from '../services/documentos.service.js'
import { idValido, responderError } from '../utils/http.js'

export async function subir(req, res, next) {
  try {
    const { tipo, archivo, nombreArchivo } = req.body ?? {}
    const documento = await service.subir(req.usuario, { tipo, archivo, nombreArchivo })
    await service.recalcularNivel(req.usuario.id)
    const datos = documento.toJSON()
    delete datos.archivo
    res.status(201).json(datos)
  } catch (error) {
    responderError(error, res, next)
  }
}

export async function mios(req, res, next) {
  try {
    res.json(await service.deUsuario(req.usuario.id))
  } catch (error) {
    next(error)
  }
}

export async function listar(req, res, next) {
  try {
    res.json(await service.listar({ estado: req.query.estado }))
  } catch (error) {
    next(error)
  }
}

export async function obtener(req, res, next) {
  if (!idValido(req, res)) return
  try {
    const documento = await service.conArchivo(req.params.id)
    if (!documento) return res.status(404).json({ error: 'Documento no encontrado' })
    res.json(documento.toJSON())
  } catch (error) {
    next(error)
  }
}

export async function revisar(req, res, next) {
  if (!idValido(req, res)) return
  try {
    const { estado, notaAdmin } = req.body ?? {}
    if (!['aprobado', 'rechazado'].includes(estado)) {
      return res.status(400).json({ error: 'estado debe ser aprobado o rechazado' })
    }
    if (estado === 'rechazado' && !String(notaAdmin ?? '').trim()) {
      return res.status(400).json({ error: 'Escribe una nota para explicar el rechazo' })
    }
    const documento = await service.conArchivo(req.params.id)
    if (!documento) return res.status(404).json({ error: 'Documento no encontrado' })
    if (String(documento.usuarioId._id) === String(req.usuario.id)) {
      return res.status(403).json({ error: 'No puedes revisar tus propios documentos' })
    }
    const revisado = await service.revisar(documento, req.usuario, { estado, notaAdmin: String(notaAdmin ?? '').trim() })
    const datos = revisado.toJSON()
    delete datos.archivo
    res.json(datos)
  } catch (error) {
    responderError(error, res, next)
  }
}
