import { preparacionDe } from '../data/preparacion'

export default function HojaPreparacion({ tipo, hoja = preparacionDe(tipo) }) {
  if (!hoja) return null
  return (
    <div className="hoja-preparacion">
      <h4>
        <span>{hoja.icono}</span> Cómo preparar: {hoja.titulo}
      </h4>
      <ol>
        {hoja.pasos.map((paso) => (
          <li key={paso}>{paso}</li>
        ))}
      </ol>
    </div>
  )
}
