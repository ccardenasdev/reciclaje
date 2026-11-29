import Alert from '@mui/material/Alert'

import EstadoCarga from '../components/EstadoCarga'
import HojaPreparacion from '../components/HojaPreparacion'
import TablaPermisos from '../components/TablaPermisos'
import { PREPARACION } from '../data/preparacion'

export default function Reglas({ precios, cargando, error }) {
  if (cargando || error) return <EstadoCarga cargando={cargando} error={error} />

  return (
    <section>
      <h1 className="titulo-pagina">Reglas por material</h1>
      <p className="subtitulo-pagina">
        Algunos residuos solo los puede recibir quien tenga un permiso ambiental. La plataforma lo revisa antes de dejar
        publicar u ofertar.
      </p>

      <TablaPermisos precios={precios} />

      <h2 className="titulo-seccion" style={{ marginTop: 48 }}>Cómo preparar cada material</h2>
      <div className="grid-preparacion">
        {PREPARACION.map((hoja) => (
          <HojaPreparacion key={hoja.clave} hoja={hoja} />
        ))}
      </div>

      <Alert severity="info" variant="outlined" sx={{ mt: 4 }}>
        Información de referencia para el proyecto, no es asesoría legal.
      </Alert>
    </section>
  )
}
