import express from 'express'
import cors from 'cors'
import 'dotenv/config'

import publicacionesRoutes from './routes/publicaciones.routes.js'
import tareasRoutes from './routes/tareas.routes.js'
import { estaConectada } from './db.js'
import { logger } from './middlewares/logger.js'

const app = express()

// Muestra cada petición en la terminal (va primero para que registre todas, incluso las que fallan).
app.use(logger)

// Quién puede llamar a la API desde el navegador.
const permitidos = (process.env.ALLOWED_ORIGINS || 'http://localhost:5173').split(',').map((o) => o.trim())
app.use(cors({ origin: permitidos }))

// Sin esto req.body llega undefined. 2mb por las fotos en base64.
app.use(express.json({ limit: '2mb' }))

app.get('/', (req, res) => res.json({ mensaje: 'API de ReciclaConecta funcionando' }))
// true / false: ¿la API está conectada a MongoDB?
app.get('/estado', (req, res) => {
  const conectada = estaConectada()
  res.status(conectada ? 200 : 503).json({ conectada })
})
app.use('/publicaciones', publicacionesRoutes)
app.use('/tareas', tareasRoutes)

// Ruta que no existe → 404
app.use((req, res) => res.status(404).json({ error: 'Ruta no encontrada' }))

// Un solo lugar para cerrar errores: log completo aquí, mensaje corto al cliente.
app.use((error, req, res, next) => {
  console.error(error)
  if (error.type === 'entity.parse.failed') return res.status(400).json({ error: 'El JSON enviado no es válido' })
  if (error.type === 'entity.too.large') return res.status(413).json({ error: 'La foto es demasiado pesada' })
  res.status(500).json({ error: 'Error interno' })
})

// app.js solo arma la aplicación; server.js la conecta a la BD y la prende.
export default app
