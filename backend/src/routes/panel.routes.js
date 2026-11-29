import { Router } from 'express'
import { requiereSesion } from '../middlewares/auth.js'
import { resumen } from '../services/panel.service.js'

const router = Router()

router.get('/resumen', requiereSesion, async (req, res, next) => {
  try {
    res.json(await resumen(req.usuario))
  } catch (error) {
    next(error)
  }
})

export default router
