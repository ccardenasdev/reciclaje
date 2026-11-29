import { Link as RouterLink, useOutletContext } from 'react-router-dom'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Paper from '@mui/material/Paper'

import Cubo3D from '../../components/Cubo3D'
import EstadoCarga from '../../components/EstadoCarga'
import Numero from '../../components/Numero'
import ListaOfertas from '../../components/panel/ListaOfertas'
import TablaMisPublicaciones from '../../components/panel/TablaMisPublicaciones'
import { useSesion } from '../../context/sesion'
import { DOCUMENTOS, ESTADO_DOCUMENTO, NIVEL } from '../../data/documentos'
import { useApi } from '../../hooks/useApi'
import { useInclinacion3D } from '../../hooks/useInclinacion3D'
import { esDueno } from '../../utils/api'
import { formatoPesos } from '../../utils/precio'

const ROL = { vendedor: 'Vendedor', comprador: 'Comprador', admin: 'Admin' }
const ESTADO_CUENTA = {
  sin_documentos: { texto: 'Sin documentos', color: 'default' },
  pendiente: { texto: 'En revisión', color: 'warning' },
  aprobado: { texto: 'Verificada', color: 'success' },
  rechazado: { texto: 'Documento rechazado', color: 'error' },
}
const MEDALLA = { Bronce: '🥉', Plata: '🥈', Oro: '🥇' }

function carasNivel(nivel) {
  const medalla = MEDALLA[nivel]
  return [
    { clase: 'frente', icono: medalla, texto: nivel, tipo: 'frente', normal: [0, 0, 1] },
    { clase: 'atras', icono: medalla, texto: nivel, tipo: 'atras', normal: [0, 0, -1] },
    { clase: 'derecha', icono: '♻️', texto: 'Recicla', tipo: 'derecha', normal: [1, 0, 0] },
    { clase: 'izquierda', icono: '🌱', texto: 'Cuida', tipo: 'izquierda', normal: [-1, 0, 0] },
    { clase: 'arriba', icono: '⭐', texto: 'Nivel', tipo: 'arriba', normal: [0, -1, 0] },
    { clase: 'abajo', icono: medalla, texto: nivel, tipo: 'abajo', normal: [0, 1, 0] },
  ]
}

function TarjetaResumen({ icono, titulo, children, nota }) {
  const inclinacion = useInclinacion3D(16)
  return (
    <div className="escena-3d">
      <div className="tarjeta-3d tarjeta-resumen" {...inclinacion}>
        <span className="tarjeta-resumen-icono">{icono}</span>
        <small>{titulo}</small>
        <strong>{children}</strong>
        {nota && <span className="texto-suave tarjeta-resumen-nota">{nota}</span>}
        <span className="brillo" />
      </div>
    </div>
  )
}

export default function Panel({ publicaciones }) {
  const { usuario } = useSesion()
  const resumen = useOutletContext()
  const documentos = useApi('/documentos/mios')

  if (resumen.cargando || resumen.error) return <EstadoCarga cargando={resumen.cargando} error={resumen.error} />

  const r = resumen.datos
  const mias = publicaciones.filter((p) => p.activo && esDueno(p, usuario))
  const cuenta = ESTADO_CUENTA[usuario.estadoVerificacion] ?? ESTADO_CUENTA.sin_documentos
  const ultimoDe = (tipo) => documentos.datos?.find((d) => d.tipo === tipo)

  return (
    <section className="panel-resumen">
      <header className="panel-saludo">
        <h1>
          Hola, <span className="texto-holografico">{usuario.nombre.split(' ')[0]}</span>
        </h1>
        <div className="panel-chips">
          {usuario.roles.map((rol) => <Chip key={rol} label={ROL[rol]} className="chip-tipo" />)}
          <Chip label={`Cuenta: ${cuenta.texto}`} color={cuenta.color} />
          <Chip label={`Nivel: ${NIVEL[usuario.nivelVerificacion]}`} variant="outlined" />
        </div>
      </header>

      <div className="grid-resumen">
        <TarjetaResumen icono="⚖️" titulo="Kilos vendidos">
          <Numero valor={r.kilosVendidos} /> kg
        </TarjetaResumen>
        <TarjetaResumen icono="💰" titulo="Total ganado">
          <Numero valor={r.totalGanado} formato={formatoPesos} />
        </TarjetaResumen>
        <TarjetaResumen icono="💬" titulo="Ofertas nuevas" nota={r.ofertasNuevas > 0 ? 'Revisa y elige la mejor' : 'Sin ofertas pendientes'}>
          <Numero valor={r.ofertasNuevas} />
          {r.ofertasNuevas > 0 && <span className="punto-latido" />}
        </TarjetaResumen>
        <TarjetaResumen icono="🌍" titulo="CO₂ evitado" nota="Mostramos los kilos: aún no hay un factor de CO₂ confiable por material.">
          <Numero valor={r.kilosVendidos} /> kg
        </TarjetaResumen>
      </div>

      <div className="grid-panel">
        <Paper className="panel-vidrio panel-bloque">
          <div className="panel-bloque-cabecera">
            <h2>Mis publicaciones</h2>
            <Button size="small" component={RouterLink} to="/panel/publicaciones">Ver todas</Button>
          </div>
          <TablaMisPublicaciones publicaciones={mias} limite={5} />
        </Paper>

        <Paper className="panel-vidrio panel-bloque panel-nivel">
          <h2>Tu nivel</h2>
          <Cubo3D caras={carasNivel(r.nivel)} alElegir={() => {}} titulo={`Nivel ${r.nivel}`} className="cubo-pequeno" />
          <p>
            <strong>{r.nivel}</strong>
            {r.siguiente ? ` · te faltan ${Math.ceil(r.faltan)} kg para ${r.siguiente}` : ' · ¡nivel máximo!'}
          </p>
          <div className="barra-holografica" role="progressbar" aria-valuenow={Math.round(r.progreso * 100)}
            aria-valuemin={0} aria-valuemax={100}>
            <span style={{ width: `${Math.round(r.progreso * 100)}%` }} />
          </div>
        </Paper>

        <Paper className="panel-vidrio panel-bloque">
          <div className="panel-bloque-cabecera">
            <h2>Ofertas recientes</h2>
            <Button size="small" component={RouterLink} to="/panel/ofertas">Ver todas</Button>
          </div>
          <ListaOfertas publicaciones={mias} limite={4} />
        </Paper>

        <Paper className="panel-vidrio panel-bloque">
          <div className="panel-bloque-cabecera">
            <h2>Verificación de cuenta</h2>
            <Button size="small" component={RouterLink} to="/panel/documentos">Gestionar</Button>
          </div>
          <div className="lista-verificacion">
            {DOCUMENTOS.slice(0, 4).map((doc) => {
              const estado = ESTADO_DOCUMENTO[ultimoDe(doc.tipo)?.estado]
              return (
                <div key={doc.tipo} className="fila-verificacion">
                  <span>{doc.nombre}</span>
                  <Chip size="small" label={estado?.texto ?? 'Sin subir'} color={estado?.color ?? 'default'}
                    variant={estado ? 'filled' : 'outlined'} />
                </div>
              )
            })}
          </div>
        </Paper>
      </div>
    </section>
  )
}
