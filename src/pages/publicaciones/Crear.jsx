import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Paper from '@mui/material/Paper'

import FormularioPublicacion from '../../components/FormularioPublicacion'
import { useSesion } from '../../context/sesion'
import { buscarTipo } from '../../utils/precio'

export default function Crear({ precios, onCrear }) {
  const navigate = useNavigate()
  const { usuario } = useSesion()
  const [params] = useSearchParams()
  const [error, setError] = useState('')

  const tipoInicial = precios.some((p) => p.tipo === params.get('tipo')) ? params.get('tipo') : ''
  const unidadMaterial = buscarTipo(precios, tipoInicial)?.unidad
  const unidadInicial = ['unidades', 'litros'].includes(unidadMaterial) ? unidadMaterial : 'kg'

  const guardar = async (datos) => {
    try {
      const id = await onCrear(datos)
      navigate(`/publicaciones/${id}`)
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <section className="contenedor-form">
      <h1 className="titulo-pagina">Publicar material</h1>
      <p className="subtitulo-pagina">Cuéntanos qué tienes y te mostramos cuánto podría valer.</p>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Paper className="panel-vidrio" sx={{ p: { xs: 2.5, sm: 4 } }}>
        <FormularioPublicacion key={tipoInicial} inicial={{ tipo: tipoInicial, unidad: unidadInicial, barrio: usuario?.barrio ?? '' }}
          precios={precios} usuario={usuario} textoBoton="Publicar"
          onGuardar={guardar} onCancelar={() => navigate('/publicaciones')}
          aviso={usuario && (
            <Alert severity="info">
              Publicarás como <strong>{usuario.razonSocial || usuario.nombre}</strong>. Tu celular y correo solo los
              verá el comprador que elijas.
            </Alert>
          )} />
      </Paper>
    </section>
  )
}
