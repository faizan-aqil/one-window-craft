import { Router } from 'express'
import { authRequired } from '../middleware/auth.js'
import { superAdminOnly } from '../middleware/permissions.js'
import { wrap } from '../utils/helpers.js'
import * as c from '../controllers/userController.js'

const router = Router()
router.use(authRequired, superAdminOnly)

router.get('/', wrap(c.listClients))
router.post('/', wrap(c.createClient))
router.put('/:id', wrap(c.updateClient))
router.delete('/:id', wrap(c.deleteClient))

export default router
