import mongoose from 'mongoose'
import { conectarBD } from '../db.js'
import { Usuario } from '../models/usuario.js'
import { registrar } from '../services/auth.service.js'

const { ADMIN_CORREO, ADMIN_CONTRASENA } = process.env
if (!ADMIN_CORREO || !ADMIN_CONTRASENA) {
  console.error('Faltan ADMIN_CORREO y ADMIN_CONTRASENA en el .env')
  process.exit(1)
}

if (!(await conectarBD())) process.exit(1)

const existente = await Usuario.findOne({ correo: ADMIN_CORREO.toLowerCase() })
if (existente) {
  if (!existente.roles.includes('admin')) {
    existente.roles.push('admin')
    await existente.save()
    console.log(`${ADMIN_CORREO} ya existía: se le agregó el rol admin.`)
  } else {
    console.log(`${ADMIN_CORREO} ya es admin, no se cambió nada.`)
  }
} else {
  await registrar(
    { nombre: 'Administrador', correo: ADMIN_CORREO, contrasena: ADMIN_CONTRASENA, roles: ['admin'] },
    { permitirAdmin: true },
  )
  console.log(`Admin creado: ${ADMIN_CORREO}`)
}

await mongoose.disconnect()
