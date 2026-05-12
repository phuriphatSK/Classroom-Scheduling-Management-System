import { Router } from 'express'

import {
  createSubject,
  deleteSubject,
  getSubjects,
  importCSV,
  updateSubject,
} from '../controllers/subject.controller'

import { upload } from '../lib/multer'

const router = Router()

// [สำคัญ] /import ต้องอยู่ก่อน /:id
// ถ้าไม่งั้น Express จะตีความ "import" เป็น id parameter
router.post('/import', upload.single('file'), importCSV)

router.get('/', getSubjects)
router.post('/', createSubject)
router.put('/:id', updateSubject)
router.delete('/:id', deleteSubject)

export default router