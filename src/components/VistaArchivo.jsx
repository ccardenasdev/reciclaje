import { esPdf } from '../utils/archivo'

export default function VistaArchivo({ archivo, nombre, escanear = false }) {
  return (
    <div className={`vista-archivo ${escanear ? 'vista-escaneo' : ''}`}>
      {esPdf(archivo) ? (
        <object data={archivo} type="application/pdf" aria-label={nombre}>
          <a href={archivo} download={nombre || 'documento.pdf'}>Descargar PDF</a>
        </object>
      ) : (
        <img src={archivo} alt={nombre || 'Documento'} />
      )}
      {escanear && <span className="linea-escaneo" aria-hidden="true" />}
    </div>
  )
}
