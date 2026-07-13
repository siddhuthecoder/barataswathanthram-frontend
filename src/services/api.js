import axios from 'axios'
import { API_URL } from '../utils/constants'

const api = axios.create({
  baseURL: API_URL,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('bs_token')

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && localStorage.getItem('bs_token')) {
      localStorage.removeItem('bs_token')
      localStorage.removeItem('bs_user')
      window.location.href = '/admin/login'
    }

    return Promise.reject(error)
  }
)

export default api
