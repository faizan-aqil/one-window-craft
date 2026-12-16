import { Router } from 'express'
import { authRequired } from '../middleware/auth.js'
import { resourceAccess } from '../middleware/permissions.js'
import { RESOURCE_NAMES } from '../models/index.js'
import { wrap } from '../utils/helpers.js'
import * as c from '../controllers/resourceController.js'

const router = Router()

function knownResource(req, res, next) {
  if (!RESOURCE_NAMES.includes(req.params.resource)) return res.status(404).json({ message: 'Unknown resource' })
  next()
}
const guard = [authRequired, knownResource, resourceAccess]

router.get('/:resource', ...guard, wrap(c.list))
router.get('/:resource/:id', ...guard, wrap(c.getOne))
router.post('/:resource', ...guard, wrap(c.create))
router.put('/:resource/:id', ...guard, wrap(c.update))
router.delete('/:resource/:id', ...guard, wrap(c.remove))

export default router
