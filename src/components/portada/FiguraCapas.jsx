export default function FiguraCapas({ capas, progreso, distancia = 70, girando = false }) {
  return (
    <div className="figura-escena" aria-hidden="true">
      <div className={`figura-pila ${girando ? 'figura-girando' : ''}`}>
        {capas.map((capa, i) => {
          const z = i * 14 + progreso * distancia * i
          return (
            <div
              key={capa.nombre}
              className={`capa capa-${capa.forma}`}
              style={{ '--capa-color': capa.color, transform: `translateZ(${z}px)` }}
            >
              {capa.icono && <span className="capa-icono">{capa.icono}</span>}
              <span className="capa-etiqueta" style={{ opacity: Math.max(0, progreso * 1.6 - 0.4) }}>
                {capa.nombre}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
