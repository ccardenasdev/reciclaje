import 'dotenv/config'
import app from './src/app.js'
import { conectarBD } from './src/db.js'

const PORT = process.env.PORT || 3000

const conectada = await conectarBD()
if (!conectada) process.exit(1)

app.listen(PORT, () => console.log(`Servidor escuchando en el puerto ${PORT}`))
