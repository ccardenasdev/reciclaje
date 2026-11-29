import dns from 'node:dns'
import mongoose from 'mongoose'
import 'dotenv/config'

// Algunas redes de Windows no resuelven las direcciones "mongodb+srv" (error querySrv ECONNREFUSED).
// Le decimos a Node que use el DNS de Google y Cloudflare para buscar el cluster.
dns.setServers(['8.8.8.8', '1.1.1.1'])

// Se conecta a MongoDB y devuelve true si funcionó o false si falló.
// Quien la llama decide qué hacer (server.js apaga el servidor si es false).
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

// true / false: ¿la conexión está abierta en este momento? (readyState 1 = conectado)
export function estaConectada() {
  return mongoose.connection.readyState === 1
}

// Devuelve una colección lista para usar directamente (find, insertOne, updateOne...).
// Ejemplo: const tareas = obtenerColeccion('tareas'); await tareas.find().toArray()
export function obtenerColeccion(nombre) {
  if (!estaConectada()) throw new Error('La base de datos no está conectada')
  return mongoose.connection.collection(nombre)
}
