import { Route, Routes } from 'react-router-dom'

import Layout from './components/Layout'
import { useCrud } from './hooks/useCrud'

// Si existe VITE_API_URL (archivo .env.local), los datos van a MongoDB por el backend.
// Si no, se usa el .json de prueba (así la página de Vercel sigue funcionando sin backend).
const API = import.meta.env.VITE_API_URL

import Inicio from './pages/Inicio'
import Precios from './pages/Precios'
import NoEncontrada from './pages/NoEncontrada'

import PublicacionesListado from './pages/publicaciones/Listado'
import PublicacionesCrear from './pages/publicaciones/Crear'
import PublicacionesEditar from './pages/publicaciones/Editar'
import PublicacionesDetalle from './pages/publicaciones/Detalle'

import TareasListado from './pages/tareas/Listado'
import TareasCrear from './pages/tareas/Crear'
import TareasEditar from './pages/tareas/Editar'

export default function App() {
  // El estado vive aquí, en el componente que no se desmonta al navegar.
  const publicaciones = useCrud(API ? `${API}/publicaciones` : '/data/publicaciones.json')
  const precios = useCrud('/data/precios.json')
  // Las tareas se borran de verdad (DELETE real), no se desactivan como las publicaciones.
  const tareas = useCrud(API ? `${API}/tareas` : '/data/tareas.json', { borradoLogico: false })

  // Verdadero / falso: marcar o desmarcar una tarea como completada.
  const completarTarea = (id, completada) => tareas.actualizar(id, { completada })

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          path="/"
          element={<Inicio publicaciones={publicaciones.items} precios={precios.items} />}
        />
        <Route
          path="precios"
          element={
            <Precios items={precios.items} cargando={precios.cargando} error={precios.error} />
          }
        />

        <Route path="publicaciones">
          <Route
            index
            element={
              <PublicacionesListado
                items={publicaciones.items}
                precios={precios.items}
                cargando={publicaciones.cargando}
                error={publicaciones.error}
                onEliminar={publicaciones.eliminar}
                onRestaurar={publicaciones.restaurar}
              />
            }
          />
          <Route
            path="crear"
            element={<PublicacionesCrear precios={precios.items} onCrear={publicaciones.crear} />}
          />
          <Route
            path="editar/:id"
            element={
              <PublicacionesEditar
                items={publicaciones.items}
                precios={precios.items}
                cargando={publicaciones.cargando}
                onActualizar={publicaciones.actualizar}
              />
            }
          />
          <Route
            path=":id"
            element={
              <PublicacionesDetalle
                items={publicaciones.items}
                precios={precios.items}
                cargando={publicaciones.cargando}
                onActualizar={publicaciones.actualizar}
              />
            }
          />
        </Route>

        <Route path="tareas">
          <Route
            index
            element={
              <TareasListado
                items={tareas.items}
                cargando={tareas.cargando}
                error={tareas.error}
                onEliminar={tareas.eliminar}
                onCompletar={completarTarea}
              />
            }
          />
          <Route path="crear" element={<TareasCrear onCrear={tareas.crear} />} />
          <Route
            path="editar/:id"
            element={
              <TareasEditar items={tareas.items} cargando={tareas.cargando} onActualizar={tareas.actualizar} />
            }
          />
        </Route>

        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  )
}
