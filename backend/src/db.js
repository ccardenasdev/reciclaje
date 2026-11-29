import dns from 'node:dns'
import mongoose from 'mongoose'
import 'dotenv/config'

dns.setServers(['8.8.8.8', '1.1.1.1'])

export async function conectarBD() {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('Conectado a la base de datos')
    return true
  } catch (error) {
    console.error('Error de conexión:', error.message)
    return false
  }
}

export function estaConectada() {
  return mongoose.connection.readyState === 1
}

export function obtenerColeccion(nombre) {
  if (!estaConectada()) throw new Error('La base de datos no está conectada')
  return mongoose.connection.collection(nombre)
}
