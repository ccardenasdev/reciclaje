import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Paper from '@mui/material/Paper'

import EstadoCarga from '../../components/EstadoCarga'
import FormularioPublicacion from '../../components/FormularioPublicacion'
import NoEncontrada from '../NoEncontrada'

export default function Editar({ items, precios, cargando, onActualizar }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [error, setError] = useState('')

  if (cargando) return <EstadoCarga cargando />

  const publicacion = items.find((p) => p.id === id)
  if (!publicacion || !publicacion.activo) return <NoEncontrada />

  const guardar = async (datos) => {
    try {
      await onActualizar(publicacion.id, datos)
      navigate('/publicaciones')
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <section className="contenedor-form">
      <h1 className="titulo-pagina">Editar publicación</h1>
      <p className="subtitulo-pagina">Actualiza los datos de "{publicacion.titulo}".</p>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Paper className="panel-vidrio" sx={{ p: { xs: 2.5, sm: 4 } }}>
        <FormularioPublicacion key={publicacion.id} inicial={publicacion} precios={precios}
          textoBoton="Guardar cambios" onGuardar={guardar} onCancelar={() => navigate(-1)} />
      </Paper>
    </section>
  )
}
