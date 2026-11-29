import express from 'express'
import cors from 'cors'
import 'dotenv/config'

import adminRoutes from './routes/admin.routes.js'
import authRoutes from './routes/auth.routes.js'
import documentosRoutes from './routes/documentos.routes.js'
import panelRoutes from './routes/panel.routes.js'
import publicacionesRoutes from './routes/publicaciones.routes.js'
import tareasRoutes from './routes/tareas.routes.js'
import { estaConectada } from './db.js'
import { logger } from './middlewares/logger.js'

const app = express()

app.use(logger)

const permitidos = (process.env.ALLOWED_ORIGINS || 'http://localhost:5173').split(',').map((o) => o.trim())
app.use(cors({ origin: permitidos }))

app.use(express.json({ limit: '3mb' }))

app.get('/', (req, res) => res.json({ mensaje: 'API de ReciclaConecta funcionando' }))
app.get('/estado', (req, res) => {
  const conectada = estaConectada()
  res.status(conectada ? 200 : 503).json({ conectada })
})
app.use('/auth', authRoutes)
app.use('/documentos', documentosRoutes)
app.use('/admin', adminRoutes)
app.use('/panel', panelRoutes)
app.use('/publicaciones', publicacionesRoutes)
app.use('/tareas', tareasRoutes)

app.use((req, res) => res.status(404).json({ error: 'Ruta no encontrada' }))

app.use((error, req, res, _next) => {
  console.error(error)
  if (error.type === 'entity.parse.failed') return res.status(400).json({ error: 'El JSON enviado no es válido' })
  if (error.type === 'entity.too.large') return res.status(413).json({ error: 'El archivo es demasiado pesado (máximo 2 MB)' })
  res.status(500).json({ error: 'Error interno' })
})

export default app
