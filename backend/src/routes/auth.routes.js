import { Router } from 'express'
import { login, registro, yo } from '../controllers/auth.controller.js'
import { requiereSesion } from '../middlewares/auth.js'

const router = Router()

router.post('/registro', registro)
router.post('/login', login)
router.get('/yo', requiereSesion, yo)

export default router
