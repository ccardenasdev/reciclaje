import Alert from '@mui/material/Alert'
import AlertTitle from '@mui/material/AlertTitle'

export default function AvisoSinBackend() {
  return (
    <Alert severity="info" variant="outlined" sx={{ maxWidth: 640, mx: 'auto' }}>
      <AlertTitle>Esta parte necesita el backend</AlertTitle>
      La página está en modo de prueba con archivos .json. Para ingresar, publicar u ofertar, configura
      VITE_API_URL con la dirección de la API.
    </Alert>
  )
}
