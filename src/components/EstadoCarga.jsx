// components/EstadoCarga.jsx
// Muestra los estados de una petición: cargando o error.
import Alert from '@mui/material/Alert'

export default function EstadoCarga({ cargando, error }) {
  if (cargando) {
    return (
      <div className="cargando">
        <div className="loader-3d">
          <span />
          <span />
          <span />
        </div>
        <p>Cargando...</p>
      </div>
    )
  }

  if (error) {
    return (
      <Alert severity="error" variant="filled">
        {error}
      </Alert>
    )
  }

  return null
}
