import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8090/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Interceptor: se ejecuta automáticamente antes de cada petición al backend
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

export default api