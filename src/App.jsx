import { Route, Routes } from 'react-router-dom'

import Layout from './components/Layout'
import RutaProtegida from './components/RutaProtegida'
import { useSesion } from './context/sesion'
import { useCrud } from './hooks/useCrud'
import { API } from './utils/api'

import Inicio from './pages/Inicio'
import Precios from './pages/Precios'
import Reglas from './pages/Reglas'
import NoEncontrada from './pages/NoEncontrada'

import Ingresar from './pages/cuenta/Ingresar'
import Registro from './pages/cuenta/Registro'
import Panel from './pages/panel/Panel'
import Documentos from './pages/panel/Documentos'
import MisPublicaciones from './pages/panel/MisPublicaciones'
import Ofertas from './pages/panel/Ofertas'
import PanelLayout from './pages/panel/PanelLayout'
import Perfil from './pages/panel/Perfil'
import Verificacion from './pages/admin/Verificacion'

import PublicacionesListado from './pages/publicaciones/Listado'
import PublicacionesCrear from './pages/publicaciones/Crear'
import PublicacionesEditar from './pages/publicaciones/Editar'
import PublicacionesDetalle from './pages/publicaciones/Detalle'

import TareasListado from './pages/tareas/Listado'
import TareasCrear from './pages/tareas/Crear'
import TareasEditar from './pages/tareas/Editar'

export default function App() {
  const { token } = useSesion()
  const publicaciones = useCrud(API ? `${API}/publicaciones` : '/data/publicaciones.json', { token })
  const precios = useCrud('/data/precios.json')
  const tareas = useCrud(API ? `${API}/tareas` : '/data/tareas.json', { borradoLogico: false })

  const completarTarea = (id, completada) => tareas.actualizar(id, { completada })

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio publicaciones={publicaciones.items} precios={precios.items} />} />
        <Route
          path="precios"
          element={<Precios items={precios.items} cargando={precios.cargando} error={precios.error} />}
        />

        <Route
          path="reglas"
          element={<Reglas precios={precios.items} cargando={precios.cargando} error={precios.error} />}
        />

        <Route path="ingresar" element={<Ingresar />} />
        <Route path="registro" element={<Registro />} />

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
          <Route element={<RutaProtegida />}>
            <Route path="crear" element={<PublicacionesCrear precios={precios.items} onCrear={publicaciones.crear} />} />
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
          </Route>
          <Route
            path=":id"
            element={
              <PublicacionesDetalle
                items={publicaciones.items}
                precios={precios.items}
                cargando={publicaciones.cargando}
                onAccion={publicaciones.accion}
              />
            }
          />
        </Route>

        <Route path="panel" element={<RutaProtegida />}>
          <Route element={<PanelLayout />}>
            <Route index element={<Panel publicaciones={publicaciones.items} />} />
            <Route path="publicaciones" element={<MisPublicaciones publicaciones={publicaciones.items} />} />
            <Route path="ofertas" element={<Ofertas publicaciones={publicaciones.items} />} />
            <Route path="documentos" element={<Documentos />} />
            <Route path="perfil" element={<Perfil />} />
          </Route>
        </Route>

        <Route path="admin" element={<RutaProtegida soloAdmin />}>
          <Route path="verificacion" element={<Verificacion />} />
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
            element={<TareasEditar items={tareas.items} cargando={tareas.cargando} onActualizar={tareas.actualizar} />}
          />
        </Route>

        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  )
}
