// pages/Precios.jsx
// Tabla de precios de referencia por kilo (se usa para calcular el precio estimado).
import EstadoCarga from '../components/EstadoCarga'
import Tarjeta3D from '../components/Tarjeta3D'
import { formatoPesos } from '../utils/precio'

const textoCategoria = {
  especial: 'Solo compradores verificados',
  aparato: 'Los compradores ofertan directo',
}

export default function Precios({ items, cargando, error }) {
  if (cargando || error) return <EstadoCarga cargando={cargando} error={error} />

  return (
    <section>
      <h1 className="titulo-pagina">Precios de referencia</h1>
      <p className="subtitulo-pagina">
        Valores aproximados por kilo en Medellín. Con ellos calculamos el precio estimado de cada publicación.
      </p>

      <div className="grid-precios">
        {items.map((p) => (
          <Tarjeta3D key={p.tipo} className={`precio precio-${p.categoria}`} intensidad={18}>
            <span className="precio-icono flotar">{p.icono}</span>
            <h3>{p.tipo}</h3>
            {p.categoria === 'material' ? (
              <p className="precio-valor">
                {formatoPesos(p.precioKilo)}
                <small> / kg</small>
              </p>
            ) : (
              <p className="precio-nota">{textoCategoria[p.categoria]}</p>
            )}
          </Tarjeta3D>
        ))}
      </div>
    </section>
  )
}
