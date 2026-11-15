// pages/publicaciones/Editar.jsx  ·  Update
import { useNavigate, useParams } from 'react-router-dom'
import Paper from '@mui/material/Paper'

import EstadoCarga from '../../components/EstadoCarga'
import FormularioPublicacion from '../../components/FormularioPublicacion'
import NoEncontrada from '../NoEncontrada'

export default function Editar({ items, precios, cargando, onActualizar }) {
  const { id } = useParams() // viene de la URL como texto: "3"
  const navigate = useNavigate()

  if (cargando) return <EstadoCarga cargando />

  const publicacion = items.find((p) => p.id === Number(id))
  if (!publicacion || !publicacion.activo) return <NoEncontrada />

  const guardar = (datos) => {
    onActualizar(publicacion.id, datos)
    navigate('/publicaciones')
  }

  return (
    <section className="contenedor-form">
      <h1 className="titulo-pagina">Editar publicación</h1>
      <p className="subtitulo-pagina">Actualiza los datos de "{publicacion.titulo}".</p>

      <Paper className="panel-vidrio" sx={{ p: { xs: 2.5, sm: 4 } }}>
        {/* key: si cambia la publicación, el formulario arranca de nuevo con sus datos */}
        <FormularioPublicacion key={publicacion.id} inicial={publicacion} precios={precios}
          textoBoton="Guardar cambios" onGuardar={guardar} onCancelar={() => navigate(-1)} />
      </Paper>
    </section>
  )
}
