import { readFile } from 'node:fs/promises'
import mongoose from 'mongoose'
import { conectarBD } from './db.js'
import { Publicacion } from './models/publicacion.js'

if (!(await conectarBD())) process.exit(1)

const total = await Publicacion.countDocuments()
if (total > 0) {
  console.log(`Ya hay ${total} publicaciones, no se cargó nada.`)
} else {
  const ruta = new URL('../../public/data/publicaciones.json', import.meta.url)
  const datos = JSON.parse(await readFile(ruta, 'utf-8'))
  const limpios = datos.map(({ id: _idJson, ...resto }) => resto)
  await Publicacion.insertMany(limpios)
  console.log(`Se cargaron ${limpios.length} publicaciones.`)
}

await mongoose.disconnect()
