import { useState } from 'react'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'

import EstadoCarga from '../../components/EstadoCarga'
import VistaArchivo from '../../components/VistaArchivo'
import { useSesion } from '../../context/sesion'
import { DOCUMENTOS, ESTADO_DOCUMENTO, NIVEL } from '../../data/documentos'
import { useApi } from '../../hooks/useApi'
import { pedirApi } from '../../utils/api'
import { leerArchivo } from '../../utils/archivo'

export default function Documentos() {
  const { token, usuario, refrescarUsuario } = useSesion()
  const { datos: mios, cargando, error, recargar } = useApi('/documentos/mios')
  const [elegido, setElegido] = useState(null)
  const [aviso, setAviso] = useState('')
  const [errorSubida, setErrorSubida] = useState('')
  const [enviando, setEnviando] = useState(false)

  if (cargando || error) return <EstadoCarga cargando={cargando} error={error} />

  const ultimo = (tipo) => mios.find((d) => d.tipo === tipo)

  const elegirArchivo = async (tipo, e) => {
    const archivo = e.target.files[0]
    e.target.value = ''
    if (!archivo) return
    try {
      setErrorSubida('')
      setElegido({ tipo, nombreArchivo: archivo.name, archivo: await leerArchivo(archivo) })
    } catch (err) {
      setErrorSubida(err.message)
    }
  }

  const enviar = async () => {
    setEnviando(true)
    try {
      await pedirApi('/documentos', { metodo: 'POST', cuerpo: elegido, token })
      setElegido(null)
      setAviso('Documento enviado. Un administrador lo revisará pronto.')
      recargar()
      refrescarUsuario()
    } catch (err) {
      setErrorSubida(err.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section>
      <h1 className="titulo-pagina">Mis documentos</h1>
      <p className="subtitulo-pagina">
        Nivel actual: <strong>{NIVEL[usuario.nivelVerificacion]}</strong>. Algunos materiales piden un permiso
        aprobado para comprarlos o venderlos.
      </p>

      {aviso && <Alert severity="success" sx={{ mb: 2 }} onClose={() => setAviso('')}>{aviso}</Alert>}
      {errorSubida && !elegido && <Alert severity="error" sx={{ mb: 2 }}>{errorSubida}</Alert>}

      <div className="grid-documentos">
        {DOCUMENTOS.map((doc) => {
          const actual = ultimo(doc.tipo)
          const estado = actual && ESTADO_DOCUMENTO[actual.estado]
          return (
            <div key={doc.tipo} className={`documento-tarjeta ${actual ? `documento-${actual.estado}` : ''}`}>
              <div className="documento-cabecera">
                <h3>{doc.nombre}</h3>
                {estado ? <Chip size="small" label={estado.texto} color={estado.color} /> : <Chip size="small" label="Sin subir" variant="outlined" />}
              </div>
              <p>{doc.para}</p>
              {actual?.estado === 'rechazado' && (
                <Alert severity="error" variant="outlined">Nota del admin: {actual.notaAdmin}</Alert>
              )}
              {actual?.nombreArchivo && <small className="texto-suave">📎 {actual.nombreArchivo}</small>}
              {actual?.estado !== 'aprobado' && (
                <Button variant="outlined" component="label" size="small">
                  {actual ? 'Subir otro archivo' : 'Subir archivo'}
                  <input hidden type="file" accept="image/jpeg,image/png,application/pdf"
                    onChange={(e) => elegirArchivo(doc.tipo, e)} />
                </Button>
              )}
            </div>
          )
        })}
      </div>

      <Dialog open={Boolean(elegido)} onClose={() => setElegido(null)} maxWidth="sm" fullWidth>
        <DialogTitle>Vista previa: {DOCUMENTOS.find((d) => d.tipo === elegido?.tipo)?.nombre}</DialogTitle>
        <DialogContent>
          {elegido && <VistaArchivo archivo={elegido.archivo} nombre={elegido.nombreArchivo} />}
          {errorSubida && <Alert severity="error" sx={{ mt: 2 }}>{errorSubida}</Alert>}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setElegido(null)}>Cancelar</Button>
          <Button variant="contained" className="boton-3d" onClick={enviar} disabled={enviando}>
            {enviando ? 'Enviando...' : 'Enviar a revisión'}
          </Button>
        </DialogActions>
      </Dialog>
    </section>
  )
}
