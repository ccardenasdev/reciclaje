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

export default function App() {
  // El estado vive aquí, en el componente que no se desmonta al navegar.
  const publicaciones = useCrud(API ? `${API}/publicaciones` : '/data/publicaciones.json')
  const precios = useCrud('/data/precios.json')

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

        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  )
}
