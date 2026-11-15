// pages/publicaciones/Crear.jsx  ·  Create
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'

import FormularioPublicacion from '../../components/FormularioPublicacion'
import { borrarDatosVendedor, guardarDatosVendedor, leerDatosVendedor } from '../../utils/datosVendedor'

export default function Crear({ precios, onCrear }) {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  // Datos de la última publicación hecha en este navegador (nombre, correo, celular, barrio).
  const [guardados, setGuardados] = useState(leerDatosVendedor)
  const hayGuardados = Boolean(guardados.vendedor)

  const olvidar = () => {
    borrarDatosVendedor()
    setGuardados({})
  }

  const guardar = async (datos) => {
    try {
      const id = await onCrear({ ...datos, activo: true, estado: 'disponible', ofertas: [] })
      guardarDatosVendedor(datos)
      navigate(`/publicaciones/${id}`)
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <section className="contenedor-form">
      <h1 className="titulo-pagina">Publicar material</h1>
      <p className="subtitulo-pagina">Cuéntanos qué tienes y te mostramos cuánto podría valer.</p>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Paper className="panel-vidrio" sx={{ p: { xs: 2.5, sm: 4 } }}>
        {/* key: al olvidar los datos, el formulario se reinicia vacío */}
        <FormularioPublicacion key={hayGuardados ? 'con-datos' : 'vacio'} inicial={guardados}
          precios={precios} textoBoton="Publicar"
          onGuardar={guardar} onCancelar={() => navigate('/publicaciones')}
          aviso={hayGuardados && (
            <Alert severity="info" action={<Button color="inherit" size="small" onClick={olvidar}>No soy yo</Button>}>
              Llenamos tus datos de la última vez, {guardados.vendedor}.
            </Alert>
          )} />
      </Paper>
    </section>
  )
}
