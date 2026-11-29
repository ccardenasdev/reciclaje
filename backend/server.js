// server.js
// 1. carga la app (src/app.js)  2. se conecta a MongoDB  3. se pone a escuchar
import 'dotenv/config'
import app from './src/app.js'
import { conectarBD } from './src/db.js'

const PORT = process.env.PORT || 3000

const conectada = await conectarBD()
if (!conectada) process.exit(1) // sin base de datos no tiene sentido prender la API

app.listen(PORT, () => console.log(`Servidor escuchando en el puerto ${PORT}`))
