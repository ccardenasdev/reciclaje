// middlewares/logger.js
// Middleware propio: muestra en la terminal cada petición y cuánto tardó en responder.
// Ejemplo: GET /publicaciones -> 200 (35ms)
export function logger(req, res, next) {
  const inicio = Date.now()

  res.on('finish', () => {
    const ms = Date.now() - inicio
    console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${ms}ms)`)
  })

  next() // sin esto, la petición se queda colgada
}
