import { Router } from 'express'
import { actualizar, crear, eliminar, listar, obtener } from '../controllers/publicaciones.controller.js'

const router = Router()

router.get('/', listar)
router.get('/:id', obtener)
router.post('/', crear)
router.put('/:id', actualizar)
router.patch('/:id', actualizar)
router.delete('/:id', eliminar)

export default router
