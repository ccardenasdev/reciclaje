import Chip from '@mui/material/Chip'

import { NIVEL_PERMISO, NOMBRE_PERMISO } from '../utils/permisos'

const vende = (m) =>
  m.permisoVentaEmpresa
    ? `Hogares libre · empresas con ${NOMBRE_PERMISO[m.permisoVentaEmpresa]}`
    : 'Cualquier usuario con sesión'

const compra = (m) => (m.permisoCompra ? `Solo con ${NOMBRE_PERMISO[m.permisoCompra]}` : 'Cualquier usuario con sesión')

export default function TablaPermisos({ precios }) {
  return (
    <div className="tabla-permisos" role="table">
      <div className="tabla-fila tabla-cabecera" role="row">
        <span role="columnheader">Material</span>
        <span role="columnheader">Nivel</span>
        <span role="columnheader">Quién vende</span>
        <span role="columnheader">Quién compra / recibe</span>
      </div>
      {precios.map((m) => (
        <div key={m.tipo} className="tabla-fila" role="row">
          <span role="cell">{m.icono} {m.tipo}</span>
          <span role="cell">
            <Chip size="small" label={NIVEL_PERMISO[m.nivelPermiso].texto} color={NIVEL_PERMISO[m.nivelPermiso].color} />
          </span>
          <span role="cell">{vende(m)}</span>
          <span role="cell">{compra(m)}</span>
        </div>
      ))}
    </div>
  )
}
