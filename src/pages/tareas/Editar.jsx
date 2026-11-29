// pages/tareas/Editar.jsx  ·  Update
import { useState } from 'react'
import { Link as RouterLink, useNavigate, useParams } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'

import EstadoCarga from '../../components/EstadoCarga'
import FormularioTarea from '../../components/FormularioTarea'

export default function Editar({ items, cargando, onActualizar }) {
  const { id } = useParams() // viene de la URL como texto, igual que tarea.id
  const navigate = useNavigate()
  const [error, setError] = useState('')

  if (cargando) return <EstadoCarga cargando />

  const tarea = items.find((t) => t.id === id)
  if (!tarea) {
    return (
      <Alert
        severity="warning"
        action={<Button color="inherit" size="small" component={RouterLink} to="/tareas">Volver</Button>}
      >
        No se encontró la tarea con id {id}.
      </Alert>
    )
  }

  const guardar = async (datos) => {
    try {
      await onActualizar(tarea.id, { ...datos, completada: tarea.completada })
      navigate('/tareas')
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <section className="contenedor-form">
      <h1 className="titulo-pagina">Editar tarea</h1>
      <p className="subtitulo-pagina">Actualiza los datos de "{tarea.titulo}".</p>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Paper className="panel-vidrio" sx={{ p: { xs: 2.5, sm: 4 } }}>
        {/* key: si cambia la tarea, el formulario arranca de nuevo con sus datos */}
        <FormularioTarea key={tarea.id} inicial={tarea} textoBoton="Guardar cambios"
          onGuardar={guardar} onCancelar={() => navigate('/tareas')} />
      </Paper>
    </section>
  )
}
