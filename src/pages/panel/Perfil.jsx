import Paper from '@mui/material/Paper'

import { useSesion } from '../../context/sesion'
import { NIVEL } from '../../data/documentos'

export default function Perfil() {
  const { usuario } = useSesion()
  const datos = [
    ['Nombre', usuario.nombre],
    ['Correo', usuario.correo],
    ['Celular', usuario.telefono || '—'],
    ['Barrio', usuario.barrio || '—'],
    ['Tipo', usuario.tipoPersona === 'empresa' ? `Empresa · ${usuario.razonSocial} · NIT ${usuario.nit}` : 'Persona natural'],
    ['Roles', usuario.roles.join(', ')],
    ['Nivel', NIVEL[usuario.nivelVerificacion]],
  ]

  return (
    <section>
      <h1 className="titulo-pagina">Mi perfil</h1>
      <p className="subtitulo-pagina">Estos datos se usan al publicar y al ofertar.</p>
      <Paper className="panel-vidrio panel-bloque">
        <dl className="perfil-datos">
          {datos.map(([etiqueta, valor]) => (
            <div key={etiqueta}>
              <dt>{etiqueta}</dt>
              <dd>{valor}</dd>
            </div>
          ))}
        </dl>
      </Paper>
    </section>
  )
}
