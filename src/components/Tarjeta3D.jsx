// components/Tarjeta3D.jsx
// Envoltorio reutilizable: inclina su contenido en 3D siguiendo el mouse.
// Usa useState y eventos (onMouseMove / onMouseLeave) como vimos en clase.
import { useState } from 'react'

export default function Tarjeta3D({ children, className = '', intensidad = 12 }) {
  const [giro, setGiro] = useState({ x: 0, y: 0, luzX: 50, luzY: 50 })

  const mover = (e) => {
    const caja = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - caja.left) / caja.width // 0 a 1
    const py = (e.clientY - caja.top) / caja.height // 0 a 1
    setGiro({
      x: (0.5 - py) * intensidad,
      y: (px - 0.5) * intensidad,
      luzX: px * 100,
      luzY: py * 100,
    })
  }

  const salir = () => setGiro({ x: 0, y: 0, luzX: 50, luzY: 50 })

  return (
    <div className="escena-3d">
      <div
        className={`tarjeta-3d ${className}`}
        onMouseMove={mover}
        onMouseLeave={salir}
        style={{
          '--giro-x': `${giro.x}deg`,
          '--giro-y': `${giro.y}deg`,
          '--luz-x': `${giro.luzX}%`,
          '--luz-y': `${giro.luzY}%`,
        }}
      >
        {children}
        <span className="brillo" />
      </div>
    </div>
  )
}
