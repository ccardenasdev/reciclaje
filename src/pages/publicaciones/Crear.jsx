// pages/publicaciones/Crear.jsx  ·  Create
import { useNavigate } from 'react-router-dom'
import Paper from '@mui/material/Paper'

import FormularioPublicacion from '../../components/FormularioPublicacion'

export default function Crear({ precios, onCrear }) {
  const navigate = useNavigate()

  const guardar = (datos) => {
    const id = onCrear({ ...datos, activo: true, estado: 'disponible', ofertas: [] })
    navigate(`/publicaciones/${id}`)
  }

  return (
    <section className="contenedor-form">
      <h1 className="titulo-pagina">Publicar material</h1>
      <p className="subtitulo-pagina">Cuéntanos qué tienes y te mostramos cuánto podría valer.</p>

      <Paper className="panel-vidrio" sx={{ p: { xs: 2.5, sm: 4 } }}>
        <FormularioPublicacion precios={precios} textoBoton="Publicar"
          onGuardar={guardar} onCancelar={() => navigate('/publicaciones')} />
      </Paper>
    </section>
  )
}
