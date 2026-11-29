// pages/tareas/Crear.jsx  ·  Create
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Paper from '@mui/material/Paper'

import FormularioTarea from '../../components/FormularioTarea'

export default function Crear({ onCrear }) {
  const navigate = useNavigate()
  const [error, setError] = useState('')

  const guardar = async (datos) => {
    try {
      // Toda tarea nueva empieza sin completar.
      await onCrear({ ...datos, completada: false })
      // navigate() porque la navegación es consecuencia de una acción, no de un clic en un enlace.
      navigate('/tareas')
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <section className="contenedor-form">
      <h1 className="titulo-pagina">Nueva tarea</h1>
      <p className="subtitulo-pagina">Anota lo que falta por hacer con tu material reciclable.</p>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Paper className="panel-vidrio" sx={{ p: { xs: 2.5, sm: 4 } }}>
        <FormularioTarea textoBoton="Guardar" onGuardar={guardar} onCancelar={() => navigate('/tareas')} />
      </Paper>
    </section>
  )
}
