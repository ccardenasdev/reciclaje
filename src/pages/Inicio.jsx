import { Link as RouterLink } from 'react-router-dom'
import Button from '@mui/material/Button'

import Cubo3D from '../components/Cubo3D'
import Numero from '../components/Numero'
import Tarjeta3D from '../components/Tarjeta3D'
import { calcularPrecio, formatoPesos, aKilos } from '../utils/precio'

const pasos = [
  ['📸', 'Publica tu material', 'Elige el tipo, escribe la cantidad, sube una foto y pon tu barrio.'],
  ['🧮', 'Mira cuánto vale', 'Calculamos un precio estimado con una tabla de referencia por kilo.'],
  ['🤝', 'Elige la mejor oferta', 'Los compradores de tu zona ofertan y tú decides con quién cerrar el trato.'],
]

const usuarios = [
  ['🏠', 'Hogares'],
  ['🛺', 'Recicladores de oficio'],
  ['🏭', 'Acopios y empresas'],
  ['🖨️', 'Impresión 3D'],
  ['🔧', 'Reparadores'],
]

export default function Inicio({ publicaciones, precios }) {
  const activas = publicaciones.filter((p) => p.activo)
  const kilos = activas.filter((p) => p.unidad !== 'unidades').reduce((total, p) => total + aKilos(p.cantidad, p.unidad), 0)
  const valor = activas.reduce((total, p) => total + (calcularPrecio(precios, p) ?? 0), 0)
  const ofertas = activas.reduce((total, p) => total + p.ofertas.length, 0)

  const estadisticas = [
    [<Numero key="a" valor={activas.length} />, 'publicaciones activas'],
    [<Numero key="k" valor={kilos} formato={(n) => `${Math.round(n)} kg`} />, 'de material listo'],
    [<Numero key="o" valor={ofertas} />, 'ofertas recibidas'],
    [<Numero key="v" valor={valor} formato={formatoPesos} />, 'en material estimado'],
  ]

  return (
    <>
      <section className="hero">
        <div className="hero-texto">
          <span className="pildora">♻ Medellín recicla con precio justo</span>
          <h1 className="titulo-hero">
            Tu reciclaje <span className="texto-3d">vale más</span> de lo que crees
          </h1>
          <p className="hero-descripcion">
            ReciclaConecta une a quienes venden material reciclable con quienes lo compran. Sin depender
            de quién pase por tu casa: publica, mira el precio estimado y elige la mejor oferta.
          </p>
          <div className="hero-botones">
            <Button variant="contained" size="large" className="boton-3d" component={RouterLink} to="/publicaciones/crear">
              Publicar mi material
            </Button>
            <Button variant="outlined" size="large" component={RouterLink} to="/publicaciones">
              Ver publicaciones
            </Button>
          </div>
        </div>

        <Cubo3D />
      </section>

      <section className="estadisticas">
        {estadisticas.map(([numero, texto]) => (
          <div key={texto} className="estadistica">
            <strong>{numero}</strong>
            <span>{texto}</span>
          </div>
        ))}
      </section>

      <section className="seccion">
        <h2 className="titulo-seccion">¿Cómo funciona?</h2>
        <div className="grid-pasos">
          {pasos.map(([icono, titulo, texto], index) => (
            <Tarjeta3D key={titulo} className="paso">
              <span className="paso-numero">0{index + 1}</span>
              <span className="paso-icono flotar">{icono}</span>
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </Tarjeta3D>
          ))}
        </div>
      </section>

      <section className="seccion">
        <h2 className="titulo-seccion">¿Quiénes la usan?</h2>
        <div className="carrusel-usuarios">
          {usuarios.map(([icono, texto]) => (
            <div key={texto} className="usuario">
              <span>{icono}</span>
              {texto}
            </div>
          ))}
        </div>
      </section>

      <section className="llamado">
        <h2>¿Tienes cartón, PET o un aparato dañado?</h2>
        <p>No lo botes. Alguien en tu barrio lo está buscando.</p>
        <Button variant="contained" size="large" className="boton-3d" component={RouterLink} to="/publicaciones/crear">
          Publicar ahora
        </Button>
      </section>
    </>
  )
}
