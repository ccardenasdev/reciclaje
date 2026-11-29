import { useEffect, useRef, useState } from 'react'

export function useContador(destino, duracion = 1200) {
  const [valor, setValor] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const numero = Number(destino) || 0
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let id
    let inicio

    const paso = (ahora) => {
      inicio ??= ahora
      const t = quieto ? 1 : Math.min((ahora - inicio) / duracion, 1)
      setValor(numero * (1 - (1 - t) ** 3))
      if (t < 1) id = requestAnimationFrame(paso)
    }

    const observador = new IntersectionObserver(([entrada]) => {
      if (!entrada.isIntersecting) return
      observador.disconnect()
      id = requestAnimationFrame(paso)
    })
    if (ref.current) observador.observe(ref.current)

    return () => {
      observador.disconnect()
      cancelAnimationFrame(id)
    }
  }, [destino, duracion])

  return [valor, ref]
}
