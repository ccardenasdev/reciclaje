import { useEffect, useState } from 'react'

// Con la sección "pegajosa" (más alta que la pantalla y con el contenido en position: sticky),
// el progreso va de 0 a 1 mientras el contenido se queda quieto y se baja por la sección.
// Solo escucha el scroll mientras la sección está visible, con requestAnimationFrame.
export function useProgresoScroll(ref) {
  const [quieto] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [progreso, setProgreso] = useState(quieto ? 1 : 0)

  useEffect(() => {
    const elemento = ref.current
    if (!elemento || quieto) return

    let id = null
    const medir = () => {
      id = null
      const caja = elemento.getBoundingClientRect()
      const recorrido = caja.height - window.innerHeight
      const valor = recorrido > 0 ? -caja.top / recorrido : (window.innerHeight - caja.top) / window.innerHeight
      setProgreso(Math.min(1, Math.max(0, valor)))
    }
    const alMoverse = () => {
      if (id === null) id = requestAnimationFrame(medir)
    }

    const observador = new IntersectionObserver(([entrada]) => {
      if (entrada.isIntersecting) {
        window.addEventListener('scroll', alMoverse, { passive: true })
        window.addEventListener('resize', alMoverse)
        alMoverse()
      } else {
        window.removeEventListener('scroll', alMoverse)
        window.removeEventListener('resize', alMoverse)
      }
    })
    observador.observe(elemento)

    return () => {
      observador.disconnect()
      window.removeEventListener('scroll', alMoverse)
      window.removeEventListener('resize', alMoverse)
      if (id !== null) cancelAnimationFrame(id)
    }
  }, [ref, quieto])

  return progreso
}
