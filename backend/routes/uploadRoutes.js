import { Router } from 'express'
import { authRequired } from '../middleware/auth.js'
import { uploadImage } from '../middleware/upload.js'
import { uploadFile } from '../controllers/uploadController.js'

const router = Router()
router.post('/', authRequired, uploadImage, uploadFile)

export default router
