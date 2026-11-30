const suave = (t) => t * t * (3 - 2 * t)

export default function FiguraDespiece({ partes, progreso, flotar = false }) {
  const p = suave(Math.min(1, Math.max(0, progreso)))
  const visibles = Math.min(1, Math.max(0, p * 2.2 - 0.5))

  return (
    <div className="despiece" aria-hidden="true">
      <div className="despiece-escenario">
        {partes.map(({ nombre, Parte, x, y, dx, dy }, i) => (
          <div key={nombre} className={`despiece-parte ${flotar ? 'despiece-flotar' : ''}`}
            style={{ transform: `translate(${x + dx * p}px, ${y + dy * p}px)`, zIndex: i + 1, animationDelay: `${i * -0.7}s` }}>
            <Parte />
          </div>
        ))}
        {partes.map(({ nombre, x, y, dx, dy, etiqueta: [lx, ly] }) => (
          <span key={`e-${nombre}`} className="despiece-etiqueta"
            style={{ transform: `translate(${x + dx * p + lx}px, ${y + dy * p + ly}px)`, opacity: visibles }}>
            {nombre}
          </span>
        ))}
      </div>
    </div>
  )
}
