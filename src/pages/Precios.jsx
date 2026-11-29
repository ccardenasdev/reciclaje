import Chip from '@mui/material/Chip'

import EstadoCarga from '../components/EstadoCarga'
import Tarjeta3D from '../components/Tarjeta3D'
import { COLORES_BOLSA } from '../data/preparacion'
import { NIVEL_PERMISO } from '../utils/permisos'
import { formatoPesos } from '../utils/precio'

const notaSinPrecio = {
  libre: 'Los compradores ofertan directo',
  verificado: 'Sin precio fijo: ofertan compradores con permiso',
  recoleccion: 'No se vende: se entrega a un gestor',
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
              <p className="precio-nota">{notaSinPrecio[p.nivelPermiso]}</p>
            )}
            <Chip size="small" label={NIVEL_PERMISO[p.nivelPermiso].texto} color={NIVEL_PERMISO[p.nivelPermiso].color}
              variant="outlined" />
          </Tarjeta3D>
        ))}
      </div>

      <h2 className="titulo-seccion" style={{ marginTop: 56 }}>¿En qué bolsa va?</h2>
      <p className="subtitulo-pagina">Código de colores de Colombia (Resolución 2184 de 2019).</p>
      <div className="grid-bolsas">
        {COLORES_BOLSA.map((b) => (
          <div key={b.color} className={`bolsa ${b.clase}`}>
            <span className="bolsa-forma" aria-hidden="true" />
            <h3>Bolsa {b.color.toLowerCase()}</h3>
            <p>{b.texto}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
