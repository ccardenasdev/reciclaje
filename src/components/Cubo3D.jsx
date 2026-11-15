// components/Cubo3D.jsx
// Cubo 3D que gira solo, hecho únicamente con CSS (transform + perspective).
const caras = [
  { clase: 'frente', icono: '📦', texto: 'Cartón' },
  { clase: 'atras', icono: '🧴', texto: 'PET' },
  { clase: 'derecha', icono: '🥫', texto: 'Aluminio' },
  { clase: 'izquierda', icono: '🔌', texto: 'Aparatos' },
  { clase: 'arriba', icono: '🔵', texto: 'Tapas' },
  { clase: 'abajo', icono: '🍾', texto: 'Vidrio' },
]

export default function Cubo3D() {
  return (
    <div className="cubo-escena" aria-hidden="true">
      <div className="orbita orbita-1" />
      <div className="orbita orbita-2" />
      <div className="cubo">
        {caras.map((cara) => (
          <div key={cara.clase} className={`cara cara-${cara.clase}`}>
            <span className="cara-icono">{cara.icono}</span>
            <span className="cara-texto">{cara.texto}</span>
          </div>
        ))}
      </div>
      <div className="sombra-cubo" />
    </div>
  )
}
