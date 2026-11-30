import Chip from '@mui/material/Chip'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'

import { formatoPesos, redondearCien } from '../utils/precio'

export default function SelectorPrecio({ etiqueta, valor, onCambiar, recomendado, minimo = 0, sugerencias = [], error }) {
  const numero = Number(valor) || 0
  const paso = Math.max(100, redondearCien((recomendado || numero) * 0.05))
  const bajo = minimo > 0 && valor !== '' && numero < minimo

  return (
    <div className={`selector-precio ${bajo ? 'selector-precio-bajo' : ''}`}>
      <span className="selector-etiqueta">{etiqueta}</span>
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        <IconButton aria-label="Bajar precio" className="selector-boton"
          disabled={numero - paso < minimo} onClick={() => onCambiar(String(Math.max(minimo, numero - paso)))}>
          −
        </IconButton>
        <TextField type="number" value={valor} onChange={(e) => onCambiar(e.target.value)} fullWidth
          error={bajo || !!error} slotProps={{ htmlInput: { min: minimo, step: 100, 'aria-label': etiqueta } }} />
        <IconButton aria-label="Subir precio" className="selector-boton" onClick={() => onCambiar(String(numero + paso))}>
          +
        </IconButton>
      </Stack>

      {sugerencias.length > 0 && (
        <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
          {sugerencias.map((s) => (
            <Chip key={s.texto} label={`${s.texto} · ${formatoPesos(s.valor)}`} onClick={() => onCambiar(String(s.valor))}
              color={numero === s.valor ? 'primary' : 'default'} variant={numero === s.valor ? 'filled' : 'outlined'} />
          ))}
        </Stack>
      )}

      <small>
        {recomendado ? `Recomendado ${formatoPesos(recomendado)}` : ''}
        {recomendado && minimo > 0 ? ' · ' : ''}
        {minimo > 0 ? `Mínimo ${formatoPesos(minimo)}` : ''}
      </small>
      {(bajo || error) && <small className="selector-error">{error || `No puede ser menor a ${formatoPesos(minimo)}`}</small>}
    </div>
  )
}
