// pages/publicaciones/Listado.jsx  ·  Read + Delete (soft delete)
import { useState } from 'react'
import { Link as RouterLink, useSearchParams } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'
import FormControlLabel from '@mui/material/FormControlLabel'
import MenuItem from '@mui/material/MenuItem'
import Switch from '@mui/material/Switch'
import TextField from '@mui/material/TextField'

import EstadoCarga from '../../components/EstadoCarga'
import TarjetaPublicacion from '../../components/TarjetaPublicacion'

export default function Listado({ items, precios, cargando, error, onEliminar, onRestaurar }) {
  const [errorAccion, setErrorAccion] = useState('')
  const [busqueda, setBusqueda] = useState('')
  // Si llegamos desde el cubo de Inicio, la URL trae el material: /publicaciones?tipo=Aluminio
  const [params] = useSearchParams()
  const [tipo, setTipo] = useState(params.get('tipo') ?? 'todos')
  const [verEliminadas, setVerEliminadas] = useState(false)
  const [aEliminar, setAEliminar] = useState(null) // publicación que se va a eliminar

  // Los tres estados de la pantalla: cargando, error y éxito.
  if (cargando || error) return <EstadoCarga cargando={cargando} error={error} />

  // Filtros sobre los datos (no cambian la lista original, solo lo que se ve).
  const texto = busqueda.toLowerCase()
  const visibles = items
    .filter((p) => (verEliminadas ? !p.activo : p.activo))
    .filter((p) => tipo === 'todos' || p.tipo === tipo)
    .filter(
      (p) =>
        p.titulo.toLowerCase().includes(texto) ||
        p.barrio.toLowerCase().includes(texto) ||
        p.vendedor.toLowerCase().includes(texto),
    )

  // Si el backend falla al eliminar o restaurar, mostramos el mensaje arriba del listado.
  const conAviso = (accion) => (id) => accion(id).then(() => setErrorAccion('')).catch((e) => setErrorAccion(e.message))

  const confirmarEliminar = () => {
    conAviso(onEliminar)(aEliminar.id)
    setAEliminar(null)
  }

  return (
    <section>
      <div className="encabezado-pagina">
        <div>
          <h1 className="titulo-pagina">Publicaciones</h1>
          <p className="subtitulo-pagina">Material reciclable y aparatos disponibles en Medellín.</p>
        </div>
        <Button variant="contained" size="large" className="boton-3d" component={RouterLink} to="/publicaciones/crear">
          + Nueva publicación
        </Button>
      </div>

      {errorAccion && <Alert severity="error" sx={{ mb: 2 }}>{errorAccion}</Alert>}

      <div className="filtros">
        <TextField label="Buscar por título, barrio o vendedor" value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)} />
        <TextField select label="Tipo" value={tipo} onChange={(e) => setTipo(e.target.value)} sx={{ maxWidth: { sm: 260 } }}>
          <MenuItem value="todos">Todos los tipos</MenuItem>
          {precios.map((p) => (
            <MenuItem key={p.tipo} value={p.tipo}>
              {p.icono} {p.tipo}
            </MenuItem>
          ))}
        </TextField>
        <FormControlLabel
          control={<Switch checked={verEliminadas} onChange={(e) => setVerEliminadas(e.target.checked)} />}
          label="Ver eliminadas"
          sx={{ flexShrink: 0 }}
        />
      </div>

      {visibles.length === 0 ? (
        <div className="vacio">
          <span className="flotar">🔍</span>
          <p>{verEliminadas ? 'No hay publicaciones eliminadas.' : 'No encontramos publicaciones con esos filtros.'}</p>
        </div>
      ) : (
        <div className="grid-tarjetas">
          {visibles.map((p) => (
            <TarjetaPublicacion key={p.id} publicacion={p} precios={precios}
              onEliminar={setAEliminar} onRestaurar={conAviso(onRestaurar)} />
          ))}
        </div>
      )}

      {/* Diálogo de confirmación: borrar es una acción, no una página */}
      <Dialog open={aEliminar !== null} onClose={() => setAEliminar(null)}>
        <DialogTitle>¿Eliminar publicación?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            "{aEliminar?.titulo}" dejará de verse en el listado. No se borra del todo: puedes
            recuperarla desde "Ver eliminadas".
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
