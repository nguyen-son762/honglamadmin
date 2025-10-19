import axios from 'axios'
import get from 'lodash.get'

const BASE_URL = import.meta.env.VITE_BASE_API_URl

const adminApi = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add a request interceptor

adminApi.interceptors.request.use(async function (config) {
  const dataInLocal = localStorage.getItem('auth-storage') || '{}'
  if (get(JSON.parse(dataInLocal), 'state.auth.jwt', '')) {
    const token = get(JSON.parse(dataInLocal), 'state.auth.jwt', '')
    config.headers['Authorization'] = `Bearer ${token}`
  }
  return config
})

// Add a response interceptor
adminApi.interceptors.response.use(
  function (response) {
    return response.data
  },
  function (error) {
    return Promise.reject(error)
  }
)

export default adminApi
