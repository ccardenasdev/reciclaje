import { useInclinacion3D } from '../hooks/useInclinacion3D'

export default function Tarjeta3D({ children, className = '', intensidad = 12 }) {
  const inclinacion = useInclinacion3D(intensidad)

  return (
    <div className="escena-3d">
      <div className={`tarjeta-3d ${className}`} {...inclinacion}>
        {children}
        <span className="brillo" />
      </div>
    </div>
  )
}
