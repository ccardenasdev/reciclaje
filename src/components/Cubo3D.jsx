import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

const CARAS_MATERIALES = [
  { clase: 'frente', icono: '📦', texto: 'Cartón', tipo: 'Cartón', normal: [0, 0, 1] },
  { clase: 'atras', icono: '🧴', texto: 'PET', tipo: 'Plástico PET', normal: [0, 0, -1] },
  { clase: 'derecha', icono: '🥫', texto: 'Aluminio', tipo: 'Aluminio', normal: [1, 0, 0] },
  { clase: 'izquierda', icono: '🔌', texto: 'Aparatos', tipo: 'Aparato para reutilizar', normal: [-1, 0, 0] },
  { clase: 'arriba', icono: '🔵', texto: 'Tapas', tipo: 'Tapas plásticas', normal: [0, -1, 0] },
  { clase: 'abajo', icono: '🍾', texto: 'Vidrio', tipo: 'Vidrio', normal: [0, 1, 0] },
]

const VUELTA_NORMAL = 360 / 16000
const VUELTA_RAPIDA = 360 / 5000
const SENSIBILIDAD = 0.5
const RAD = Math.PI / 180

function haciaElFrente([nx, ny, nz], x, y) {
  const zTrasY = -nx * Math.sin(y * RAD) + nz * Math.cos(y * RAD)
  return ny * Math.sin(x * RAD) + zTrasY * Math.cos(x * RAD)
}

export default function Cubo3D({ caras = CARAS_MATERIALES, alElegir, titulo = 'Arrastra para girar · toca una cara para ver ese material', className = '' }) {
  const navigate = useNavigate()
  const cuboRef = useRef(null)
  const giro = useRef({ x: -22, y: 0, vx: 0, vy: 0, arrastrando: false, encima: false, movido: 0, ultimo: null })

  useEffect(() => {
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let anterior = performance.now()
    let id

    const paso = (ahora) => {
      const dt = Math.min(ahora - anterior, 50)
      anterior = ahora
      const g = giro.current

      if (!g.arrastrando) {
        if (Math.abs(g.vx) > 0.005 || Math.abs(g.vy) > 0.005) {
          g.y += g.vx * dt
          g.x = Math.max(-80, Math.min(80, g.x + g.vy * dt))
          g.vx *= 0.94
          g.vy *= 0.94
        } else if (!quieto) {
          g.y += (g.encima ? VUELTA_RAPIDA : VUELTA_NORMAL) * dt
        }
      }

      if (cuboRef.current) cuboRef.current.style.transform = `rotateX(${g.x}deg) rotateY(${g.y}deg)`
      id = requestAnimationFrame(paso)
    }

    id = requestAnimationFrame(paso)
    return () => cancelAnimationFrame(id)
  }, [])

  const alPresionar = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    Object.assign(giro.current, {
      arrastrando: true, movido: 0, vx: 0, vy: 0,
      ultimo: { x: e.clientX, y: e.clientY, t: performance.now() },
    })
  }

  const alMover = (e) => {
    const g = giro.current
    if (!g.arrastrando) return
    const ahora = performance.now()
    const dx = e.clientX - g.ultimo.x
    const dy = e.clientY - g.ultimo.y
    const dt = Math.max(ahora - g.ultimo.t, 1)

    g.y += dx * SENSIBILIDAD
    g.x = Math.max(-80, Math.min(80, g.x - dy * SENSIBILIDAD))
    g.vx = (dx * SENSIBILIDAD) / dt
    g.vy = (-dy * SENSIBILIDAD) / dt
    g.movido += Math.abs(dx) + Math.abs(dy)
    g.ultimo = { x: e.clientX, y: e.clientY, t: ahora }
  }

  const alSoltar = (e) => {
    const g = giro.current
    if (!g.arrastrando) return
    g.arrastrando = false
    if (g.movido > 6) return

    const tocadas = document
      .elementsFromPoint(e.clientX, e.clientY)
      .map((el) => el.closest('[data-tipo]'))
      .filter(Boolean)
      .map((el) => caras.find((c) => c.tipo === el.dataset.tipo))
    const cara = tocadas.sort((a, b) => haciaElFrente(b.normal, g.x, g.y) - haciaElFrente(a.normal, g.x, g.y))[0]
    if (!cara) return
    if (alElegir) alElegir(cara)
    else navigate(`/publicaciones?tipo=${encodeURIComponent(cara.tipo)}`)
  }

  return (
    <div
      className={`cubo-escena ${className}`}
      title={titulo}
      onPointerDown={alPresionar}
      onPointerMove={alMover}
      onPointerUp={alSoltar}
      onPointerCancel={() => { giro.current.arrastrando = false }}
      onPointerEnter={() => { giro.current.encima = true }}
      onPointerLeave={() => { giro.current.encima = false }}
      style={{ cursor: 'grab', touchAction: 'pan-y', userSelect: 'none' }}
    >
      <div className="orbita orbita-1" />
      <div className="orbita orbita-2" />
      <div className="cubo" ref={cuboRef} style={{ animation: 'none' }}>
        {caras.map((cara) => (
          <div key={cara.clase} className={`cara cara-${cara.clase}`} data-tipo={cara.tipo}>
            <span className="cara-icono">{cara.icono}</span>
            <span className="cara-texto">{cara.texto}</span>
          </div>
        ))}
      </div>
      <div className="sombra-cubo" />
    </div>
  )
}
