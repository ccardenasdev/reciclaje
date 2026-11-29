import { useEffect, useState } from 'react'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'

import EstadoCarga from '../../components/EstadoCarga'
import VistaArchivo from '../../components/VistaArchivo'
import { useSesion } from '../../context/sesion'
import { ENLACES_GESTORES, ESTADO_DOCUMENTO, NIVEL, nombreDocumento } from '../../data/documentos'
import { useApi } from '../../hooks/useApi'
import { pedirApi } from '../../utils/api'

const fecha = (valor) => (valor ? new Date(valor).toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short' }) : '')

export default function Verificacion() {
  const { token } = useSesion()
  const pendientes = useApi('/admin/documentos?estado=pendiente')
  const historial = useApi('/admin/documentos?estado=aprobado,rechazado')
  const [elegidoId, setElegidoId] = useState(null)
  const [detalle, setDetalle] = useState(null)
  const [nota, setNota] = useState('')
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  const lista = pendientes.datos ?? []
  const actualId = elegidoId ?? lista[0]?.id ?? null

  useEffect(() => {
    if (!actualId) return
    let vigente = true
    pedirApi(`/admin/documentos/${actualId}`, { token })
      .then((d) => vigente && setDetalle(d))
      .catch((e) => vigente && setError(e.message))
    return () => {
      vigente = false
    }
  }, [actualId, token])

  if (pendientes.cargando || pendientes.error) return <EstadoCarga cargando={pendientes.cargando} error={pendientes.error} />

  const decidir = async (estado) => {
    if (estado === 'rechazado' && !nota.trim()) return setError('Escribe una nota para explicar el rechazo')
    setEnviando(true)
    try {
      await pedirApi(`/admin/documentos/${actualId}`, { metodo: 'PATCH', cuerpo: { estado, notaAdmin: nota }, token })
      setNota('')
      setError('')
      setElegidoId(null)
      setDetalle(null)
      pendientes.recargar()
      historial.recargar()
    } catch (e) {
      setError(e.message)
    } finally {
      setEnviando(false)
    }
  }

  const persona = detalle?.id === actualId ? detalle.usuarioId : null

  return (
    <section>
      <div className="encabezado-pagina">
        <div>
          <h1 className="titulo-pagina">Verificación de documentos</h1>
          <p className="subtitulo-pagina">
            {lista.length === 1 ? '1 solicitud pendiente.' : `${lista.length} solicitudes pendientes.`}
          </p>
        </div>
        <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
          {ENLACES_GESTORES.map((e) => (
            <Button key={e.url} variant="outlined" size="small" href={e.url} target="_blank" rel="noopener noreferrer">
              Gestores autorizados · {e.texto} ↗
            </Button>
          ))}
        </Stack>
      </div>

      {lista.length === 0 ? (
        <div className="vacio">
          <span className="flotar">✅</span>
          <p>No hay documentos por revisar.</p>
        </div>
      ) : (
        <div className="admin-verificacion">
          <Paper className="panel-vidrio admin-lista">
            {lista.map((d) => (
              <button key={d.id} type="button" onClick={() => { setElegidoId(d.id); setNota(''); setError('') }}
                className={`admin-solicitud ${d.id === actualId ? 'activa' : ''}`}>
                <strong>{d.usuarioId?.razonSocial || d.usuarioId?.nombre}</strong>
                <span>{nombreDocumento(d.tipo)}</span>
                <small>{fecha(d.createdAt)}</small>
              </button>
            ))}
          </Paper>

          <Paper className="panel-vidrio admin-revision">
            {!persona ? (
              <EstadoCarga cargando />
            ) : (
              <>
                <div className="documento-3d">
                  <VistaArchivo archivo={detalle.archivo} nombre={detalle.nombreArchivo} escanear />
                </div>
                <div className="admin-datos">
                  <h2>{nombreDocumento(detalle.tipo)}</h2>
                  <p>👤 {persona.nombre} · {persona.tipoPersona === 'empresa' ? `🏢 ${persona.razonSocial} · NIT ${persona.nit}` : 'Persona natural'}</p>
                  <p>✉️ {persona.correo} {persona.telefono && `· 📞 ${persona.telefono}`}</p>
                  <p>Nivel actual: <Chip size="small" label={NIVEL[persona.nivelVerificacion]} /></p>
                  <TextField label="Nota para la persona (obligatoria si rechazas)" multiline minRows={2} value={nota}
                    onChange={(e) => setNota(e.target.value)} />
                  {error && <Alert severity="error">{error}</Alert>}
                  <Stack direction="row" spacing={1}>
                    <Button variant="contained" color="success" className="boton-3d" disabled={enviando} onClick={() => decidir('aprobado')}>
                      Aprobar
                    </Button>
                    <Button variant="contained" color="error" disabled={enviando} onClick={() => decidir('rechazado')}>
                      Rechazar
                    </Button>
                  </Stack>
                </div>
              </>
            )}
          </Paper>
        </div>
      )}

      <h2 className="titulo-ofertas" style={{ marginTop: 40 }}>Historial de decisiones</h2>
      <Paper className="panel-vidrio admin-historial">
        {(historial.datos ?? []).slice(0, 20).map((d) => (
          <div key={d.id} className="historial-fila">
            <Chip size="small" label={ESTADO_DOCUMENTO[d.estado].texto} color={ESTADO_DOCUMENTO[d.estado].color} />
            <span>{nombreDocumento(d.tipo)} de <strong>{d.usuarioId?.razonSocial || d.usuarioId?.nombre}</strong></span>
            <small>{d.revisadoPor?.nombre} · {fecha(d.fechaRevision)}</small>
            {d.notaAdmin && <em>"{d.notaAdmin}"</em>}
          </div>
        ))}
        {historial.datos?.length === 0 && <p className="texto-suave">Todavía no hay decisiones.</p>}
      </Paper>
    </section>
  )
}
