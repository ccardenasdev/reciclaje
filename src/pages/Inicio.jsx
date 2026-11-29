import { useRef } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import Button from '@mui/material/Button'

import Numero from '../components/Numero'
import TablaPermisos from '../components/TablaPermisos'
import FiguraCapas from '../components/portada/FiguraCapas'
import SeccionMaterial from '../components/portada/SeccionMaterial'
import { CAPAS_HERO, SECCIONES } from '../data/portada'
import { useProgresoScroll } from '../hooks/useProgresoScroll'
import { aKilos } from '../utils/precio'

export default function Inicio({ publicaciones, precios }) {
  const heroRef = useRef(null)
  const progresoHero = useProgresoScroll(heroRef)

  const activas = publicaciones.filter((p) => p.activo)
  const kilos = activas.filter((p) => ['kg', 'bolsas'].includes(p.unidad)).reduce((t, p) => t + aKilos(p.cantidad, p.unidad), 0)
  const ofertas = activas.reduce((t, p) => t + p.ofertas.length, 0)

  return (
    <div className="portada">
      <section ref={heroRef} className="portada-seccion portada-hero" style={{ '--fondo': '#061a12', '--tinta': '#eafbef' }}>
        <div className="portada-contenido">
          <FiguraCapas capas={CAPAS_HERO} progreso={0.35 + progresoHero * 0.4} distancia={40} girando />
          <div className="portada-texto">
            <span className="pildora">♻ Medellín recicla con precio justo</span>
            <h1 className="titulo-hero">
              Todo se recicla <span className="texto-holografico">por capas.</span>
            </h1>
            <p className="hero-descripcion">
              Baja y mira cómo se separa cada material. Publica lo que tienes, mira el precio estimado y elige la mejor
              oferta; los residuos peligrosos se entregan solo a gestores autorizados.
            </p>
            <div className="hero-botones">
              <Button variant="contained" size="large" className="boton-3d" component={RouterLink} to="/publicaciones/crear">
                Publicar mi material
              </Button>
              <Button variant="outlined" size="large" component={RouterLink} to="/publicaciones">
                Ver publicaciones
              </Button>
            </div>
            <div className="portada-cifras">
              <span><strong><Numero valor={activas.length} /></strong> publicaciones activas</span>
              <span><strong><Numero valor={kilos} /> kg</strong> de material listo</span>
              <span><strong><Numero valor={ofertas} /></strong> ofertas</span>
            </div>
          </div>
        </div>
        <span className="portada-baja" aria-hidden="true">↓ baja</span>
      </section>

      {SECCIONES.map((seccion) => (
        <SeccionMaterial key={seccion.clave} seccion={seccion} />
      ))}

      <section className="portada-seccion portada-tabla" style={{ '--fondo': '#061a12', '--tinta': '#eafbef' }}>
        <div className="portada-contenido portada-contenido-columna">
          <h2>Quién puede vender y comprar</h2>
          <p className="subtitulo-pagina">Sale de la misma tabla con la que el backend revisa cada publicación y cada oferta.</p>
          <TablaPermisos precios={precios} />
          <Button variant="outlined" component={RouterLink} to="/reglas" sx={{ mt: 2 }}>
            Ver todas las reglas
          </Button>
        </div>
      </section>
    </div>
  )
}
