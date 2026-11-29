import { useEffect, useState } from 'react'

// 0 cuando la sección entra por abajo, 1 cuando su centro pasa el centro de la pantalla.
// Solo escucha el scroll mientras la sección está visible, y con requestAnimationFrame para no recalcular de más.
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
      const alto = window.innerHeight
      const valor = (alto - caja.top) / (alto / 2 + caja.height / 2)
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
