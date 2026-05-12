import multer from 'multer'

const storage = multer.memoryStorage()

// [เพิ่ม] จำกัดขนาดไฟล์ไม่เกิน 5MB และรับเฉพาะ CSV
export const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
  fileFilter: (req, file, cb) => {
    if (
      file.mimetype === 'text/csv' ||
      file.originalname.endsWith('.csv')
    ) {
      cb(null, true)
    } else {
      cb(new Error('Only CSV files are allowed'))
    }
  },
})