import { useContador } from '../hooks/useContador'

export default function Numero({ valor, formato = (n) => Math.round(n).toLocaleString('es-CO') }) {
  const [actual, ref] = useContador(valor)
  return <span ref={ref}>{formato(actual)}</span>
}
