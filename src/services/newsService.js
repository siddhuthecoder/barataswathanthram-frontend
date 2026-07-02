import api from './api'

export const fetchNews = async (params = {}) => {
  const { data } = await api.get('/news', { params })
  return data
}

export const fetchNewsById = async (id) => {
  const { data } = await api.get(`/news/${id}`)
  return data
}

export const createNews = async (formData) => {
  const { data } = await api.post('/news', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export const updateNews = async (id, formData) => {
  const { data } = await api.put(`/news/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export const deleteNews = async (id) => {
  const { data } = await api.delete(`/news/${id}`)
  return data
}

export const recordView = async (id) => {
  const { data } = await api.post(`/news/${id}/view`)
  return data
}

export const fetchMostRead = async (limit = 5) => {
  const { data } = await api.get('/news/most-read', { params: { limit } })
  return data
}
