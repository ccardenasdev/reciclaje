import { Router } from 'express'
import {
  actualizar,
  crear,
  deshacerTrato,
  elegirOferta,
  eliminar,
  listar,
  obtener,
  ofertar,
} from '../controllers/publicaciones.controller.js'
import { requiereSesion, sesionOpcional } from '../middlewares/auth.js'

const router = Router()

router.get('/', sesionOpcional, listar)
router.get('/:id', sesionOpcional, obtener)
router.post('/', requiereSesion, crear)
router.put('/:id', requiereSesion, actualizar)
router.patch('/:id', requiereSesion, actualizar)
router.delete('/:id', requiereSesion, eliminar)

router.post('/:id/ofertas', requiereSesion, ofertar)
router.patch('/:id/trato', requiereSesion, elegirOferta)
router.delete('/:id/trato', requiereSesion, deshacerTrato)

export default router
