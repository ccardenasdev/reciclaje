// components/FormularioTarea.jsx
// El mismo formulario sirve para crear y para editar una tarea (igual que Create.jsx y Edit.jsx del ejemplo de clase).
import { useState } from 'react'
import Button from '@mui/material/Button'
import MenuItem from '@mui/material/MenuItem'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

import { CATEGORIAS } from '../data/categorias'

export default function FormularioTarea({ inicial = {}, textoBoton, onGuardar, onCancelar }) {
  const [titulo, setTitulo] = useState(inicial.titulo ?? '')
  const [descripcion, setDescripcion] = useState(inicial.descripcion ?? '')
  const [categoria, setCategoria] = useState(inicial.categoria ?? '')

  const [errorTitulo, setErrorTitulo] = useState('')
  const [errorCategoria, setErrorCategoria] = useState(false)
  const [guardando, setGuardando] = useState(false)

  async function guardar() {
    // Validamos aquí para avisar rápido; el backend vuelve a validar con el schema.
    if (titulo.trim().length < 3) {
      setErrorTitulo(titulo.trim() ? 'El título debe tener al menos 3 letras' : 'El título es obligatorio')
      return
    }
    if (!categoria) {
      setErrorCategoria(true)
      return
    }

    setGuardando(true)
    try {
      await onGuardar({ titulo: titulo.trim(), descripcion: descripcion.trim(), categoria })
    } finally {
      setGuardando(false)
    }
  }

  return (
    <Stack spacing={2}>
      <Typography variant="subtitle2" sx={{ color: 'text.secondary' }}>
        * Indica que el campo es obligatorio
      </Typography>

      <TextField
        label="Título*"
        value={titulo}
        error={Boolean(errorTitulo)}
        helperText={errorTitulo || ' '}
        onChange={(e) => {
          setTitulo(e.target.value)
          setErrorTitulo('')
        }}
      />

      <TextField
        label="Descripción"
        value={descripcion}
        multiline
        minRows={3}
        onChange={(e) => setDescripcion(e.target.value)}
      />

      <TextField
        select
        label="Categoría*"
        value={categoria}
        error={errorCategoria}
        helperText={errorCategoria ? 'La categoría es obligatoria' : ' '}
        onChange={(e) => {
          setCategoria(e.target.value)
          setErrorCategoria(false)
        }}
      >
        {CATEGORIAS.map((c) => (
          <MenuItem key={c} value={c}>
            {c}
          </MenuItem>
        ))}
      </TextField>

      <Stack direction="row" spacing={1}>
        <Button variant="contained" className="boton-3d" onClick={guardar} disabled={guardando}>
          {guardando ? 'Guardando...' : textoBoton}
        </Button>
        <Button onClick={onCancelar}>Cancelar</Button>
      </Stack>
    </Stack>
  )
}
