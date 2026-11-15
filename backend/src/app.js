import express from 'express'
import cors from 'cors'
import 'dotenv/config'

import { conectarBD } from './db.js'
import publicacionesRoutes from './routes/publicaciones.routes.js'

const app = express()

// Quién puede llamar a la API desde el navegador.
const permitidos = (process.env.ALLOWED_ORIGINS || 'http://localhost:5173').split(',').map((o) => o.trim())
app.use(cors({ origin: permitidos }))

// Sin esto req.body llega undefined. 2mb por las fotos en base64.
app.use(express.json({ limit: '2mb' }))

app.get('/', (req, res) => res.json({ mensaje: 'API de ReciclaConecta funcionando' }))
app.use('/publicaciones', publicacionesRoutes)

// Ruta que no existe → 404
app.use((req, res) => res.status(404).json({ error: 'Ruta no encontrada' }))

// Un solo lugar para cerrar errores: log completo aquí, mensaje corto al cliente.
app.use((error, req, res, next) => {
  console.error(error)
  if (error.type === 'entity.parse.failed') return res.status(400).json({ error: 'El JSON enviado no es válido' })
  if (error.type === 'entity.too.large') return res.status(413).json({ error: 'La foto es demasiado pesada' })
  res.status(500).json({ error: 'Error interno' })
})

const PORT = process.env.PORT || 3000

await conectarBD()
app.listen(PORT, () => console.log(`Servidor escuchando en el puerto ${PORT}`))
