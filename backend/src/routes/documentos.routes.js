import { Router } from 'express'
import { mios, subir } from '../controllers/documentos.controller.js'
import { requiereSesion } from '../middlewares/auth.js'

const router = Router()

router.post('/', requiereSesion, subir)
router.get('/mios', requiereSesion, mios)

export default router
