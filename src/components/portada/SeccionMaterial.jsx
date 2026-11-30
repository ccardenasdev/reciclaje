import { useRef } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import Button from '@mui/material/Button'

import FiguraDespiece from './FiguraDespiece'
import HojaPreparacion from '../HojaPreparacion'
import { FIGURAS } from '../../data/figuras'
import { useProgresoScroll } from '../../hooks/useProgresoScroll'

export default function SeccionMaterial({ seccion }) {
  const ref = useRef(null)
  const progreso = useProgresoScroll(ref)

  return (
    <section ref={ref} className={`portada-seccion portada-pegajosa portada-${seccion.clave}`}
      style={{ '--fondo': seccion.fondo, '--tinta': seccion.tinta }}>
      <div className="portada-fija">
        <div className="portada-contenido">
          <FiguraDespiece partes={FIGURAS[seccion.clave]} progreso={progreso} />
          <div className="portada-texto">
            <span className="pildora">{seccion.etiqueta}</span>
            <h2>{seccion.titulo}</h2>
            <p>{seccion.texto}</p>
            {seccion.hoja && <HojaPreparacion tipo={seccion.hoja} />}
            <div className="hero-botones">
              {seccion.botones.map((b) => (
                <Button key={b.tipo} variant="contained" size="large" className="boton-3d" component={RouterLink}
                  to={`/publicaciones/crear?tipo=${encodeURIComponent(b.tipo)}`}>
                  {b.texto}
                </Button>
              ))}
            </div>
          </div>
        </div>
        <div className="portada-avance" aria-hidden="true">
          <span style={{ width: `${Math.round(progreso * 100)}%` }} />
        </div>
      </div>
    </section>
  )
}
