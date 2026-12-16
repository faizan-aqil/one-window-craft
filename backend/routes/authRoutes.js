import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { authRequired } from '../middleware/auth.js'
import { wrap } from '../utils/helpers.js'
import * as c from '../controllers/authController.js'

const router = Router()

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many login attempts. Please try again in a few minutes.' },
})

router.post('/login', loginLimiter, wrap(c.login))
router.get('/me', authRequired, c.me)
router.post('/logout', c.logout)
router.post('/change-password', authRequired, wrap(c.changePassword))

export default router
