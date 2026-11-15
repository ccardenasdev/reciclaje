import dns from 'node:dns'
import mongoose from 'mongoose'
import 'dotenv/config'

// Algunas redes de Windows no resuelven las direcciones "mongodb+srv" (error querySrv ECONNREFUSED).
// Le decimos a Node que use el DNS de Google y Cloudflare para buscar el cluster.
dns.setServers(['8.8.8.8', '1.1.1.1'])

export async function conectarBD() {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('Conectado a la base de datos')
  } catch (error) {
    console.error('Error de conexión:', error.message)
    process.exit(1)
  }
}
