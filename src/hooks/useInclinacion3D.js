import { useState } from 'react'

const REPOSO = { x: 0, y: 0, luzX: 50, luzY: 50 }

export function useInclinacion3D(intensidad = 12) {
  const [giro, setGiro] = useState(REPOSO)

  const onMouseMove = (e) => {
    const caja = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - caja.left) / caja.width
    const py = (e.clientY - caja.top) / caja.height
    setGiro({ x: (0.5 - py) * intensidad, y: (px - 0.5) * intensidad, luzX: px * 100, luzY: py * 100 })
  }

  const onMouseLeave = () => setGiro(REPOSO)

  const style = {
    '--giro-x': `${giro.x}deg`,
    '--giro-y': `${giro.y}deg`,
    '--luz-x': `${giro.luzX}%`,
    '--luz-y': `${giro.luzY}%`,
  }

  return { onMouseMove, onMouseLeave, style }
}
