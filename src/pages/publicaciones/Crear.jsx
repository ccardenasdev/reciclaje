// pages/publicaciones/Crear.jsx  ·  Create
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Paper from '@mui/material/Paper'

import FormularioPublicacion from '../../components/FormularioPublicacion'

export default function Crear({ precios, onCrear }) {
  const navigate = useNavigate()
  const [error, setError] = useState('')

  const guardar = async (datos) => {
    try {
      const id = await onCrear({ ...datos, activo: true, estado: 'disponible', ofertas: [] })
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
        <FormularioPublicacion precios={precios} textoBoton="Publicar"
          onGuardar={guardar} onCancelar={() => navigate('/publicaciones')} />
      </Paper>
    </section>
  )
}
