import { Router } from 'express'
import { authRequired } from '../middleware/auth.js'
import { superAdminOnly } from '../middleware/permissions.js'
import { wrap } from '../utils/helpers.js'
import * as c from '../controllers/contentController.js'

const router = Router()
router.use(authRequired, superAdminOnly)

router.get('/:section', wrap(c.getSection))
router.put('/:section', wrap(c.updateSection))

export default router
