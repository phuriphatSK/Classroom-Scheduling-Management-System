import axios from 'axios'

// [เพิ่ม] ใช้ env variable แทน hardcode URL
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
})