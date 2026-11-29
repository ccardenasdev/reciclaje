// pages/tareas/Listado.jsx  ·  Read + Delete (como List.jsx del ejemplo de clase)
import { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'
import MenuItem from '@mui/material/MenuItem'
import Paper from '@mui/material/Paper'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TextField from '@mui/material/TextField'

import EstadoCarga from '../../components/EstadoCarga'
import { CATEGORIAS } from '../../data/categorias'

// Color del chip según la categoría.
const COLOR_CATEGORIA = { Importante: 'primary', Urgente: 'error', Prioridad: 'warning' }

export default function Listado({ items, cargando, error, onEliminar, onCompletar }) {
  const [errorAccion, setErrorAccion] = useState('')
  const [categoria, setCategoria] = useState('todas')
  const [estado, setEstado] = useState('todas')
  // La tarea que espera confirmación en el diálogo (null = diálogo cerrado).
  const [aEliminar, setAEliminar] = useState(null)

  // Los tres estados de la pantalla: cargando, error y éxito.
  if (cargando || error) return <EstadoCarga cargando={cargando} error={error} />

  const visibles = items
    .filter((t) => categoria === 'todas' || t.categoria === categoria)
    .filter((t) => estado === 'todas' || t.completada === (estado === 'completadas'))
  const pendientes = items.filter((t) => !t.completada).length

  // Si el backend falla, mostramos el mensaje arriba de la tabla.
  const conAviso = (promesa) => promesa.then(() => setErrorAccion('')).catch((e) => setErrorAccion(e.message))

  const confirmarEliminar = () => {
    conAviso(onEliminar(aEliminar.id))
    setAEliminar(null)
  }

  return (
    <section>
      <div className="encabezado-pagina">
        <div>
          <h1 className="titulo-pagina">Tareas</h1>
          <p className="subtitulo-pagina">
            {pendientes === 0 ? 'No tienes tareas pendientes.' : `Tienes ${pendientes} tarea${pendientes === 1 ? '' : 's'} pendiente${pendientes === 1 ? '' : 's'}.`}
          </p>
        </div>
        <Button variant="contained" size="large" className="boton-3d" component={RouterLink} to="/tareas/crear">
          + Nueva tarea
        </Button>
      </div>

      {errorAccion && <Alert severity="error" sx={{ mb: 2 }}>{errorAccion}</Alert>}

      <div className="filtros">
        <TextField select label="Categoría" value={categoria} onChange={(e) => setCategoria(e.target.value)} sx={{ maxWidth: { sm: 240 } }}>
          <MenuItem value="todas">Todas las categorías</MenuItem>
          {CATEGORIAS.map((c) => (
            <MenuItem key={c} value={c}>{c}</MenuItem>
          ))}
        </TextField>
        <TextField select label="Estado" value={estado} onChange={(e) => setEstado(e.target.value)} sx={{ maxWidth: { sm: 240 } }}>
          <MenuItem value="todas">Todas</MenuItem>
          <MenuItem value="pendientes">Pendientes</MenuItem>
          <MenuItem value="completadas">Completadas</MenuItem>
        </TextField>
      </div>

      {visibles.length === 0 ? (
        <Alert severity="info">
          {items.length === 0 ? 'Todavía no hay tareas. Crea la primera.' : 'Ninguna tarea coincide con los filtros.'}
        </Alert>
      ) : (
        <TableContainer component={Paper} className="panel-vidrio">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Tarea</TableCell>
                <TableCell>Descripción</TableCell>
                <TableCell>Categoría</TableCell>
                <TableCell align="center" sx={{ minWidth: 190 }}>Completada</TableCell>
                <TableCell align="center">Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {visibles.map((tarea) => (
                <TableRow key={tarea.id} sx={{ opacity: tarea.completada ? 0.6 : 1 }}>
                  <TableCell sx={{ textDecoration: tarea.completada ? 'line-through' : 'none', fontWeight: 700 }}>
                    {tarea.titulo}
                  </TableCell>
                  <TableCell>{tarea.descripcion}</TableCell>
                  <TableCell>
                    <Chip size="small" label={tarea.categoria} color={COLOR_CATEGORIA[tarea.categoria] ?? 'default'} />
                  </TableCell>
                  <TableCell align="center">
                    {/* Verdadero / falso: cada clic invierte el valor y lo guarda en MongoDB */}
                    <Button
                      color={tarea.completada ? 'error' : 'primary'}
                      onClick={() => conAviso(onCompletar(tarea.id, !tarea.completada))}
                    >
                      {tarea.completada ? 'Marcar como pendiente' : 'Marcar como completada'}
                    </Button>
                  </TableCell>
                  <TableCell align="center" sx={{ whiteSpace: 'nowrap' }}>
                    <Button size="small" component={RouterLink} to={`/tareas/editar/${tarea.id}`}>
                      Editar
                    </Button>
                    <Button size="small" color="error" onClick={() => setAEliminar(tarea)}>
                      Eliminar
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Eliminar solo necesita confirmación, no una página aparte. */}
      <Dialog open={Boolean(aEliminar)} onClose={() => setAEliminar(null)}>
        <DialogTitle>¿Eliminar tarea?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Vas a eliminar "{aEliminar?.titulo}". Esta acción no se puede deshacer.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAEliminar(null)}>Cancelar</Button>
          <Button color="error" variant="contained" onClick={confirmarEliminar}>
            Eliminar
          </Button>
        </DialogActions>
      </Dialog>
    </section>
  )
}
