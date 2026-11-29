import { Router } from 'express'
import { listar, obtener, revisar } from '../controllers/documentos.controller.js'
import { requiereSesion } from '../middlewares/auth.js'
import { requiereRol } from '../middlewares/roles.js'

const router = Router()

router.use(requiereSesion, requiereRol('admin'))

router.get('/documentos', listar)
router.get('/documentos/:id', obtener)
router.patch('/documentos/:id', revisar)

export default router
