import API from './auth'

export const getItems = (params) => API.get('/items', { params })
export const getItem = (id) => API.get(`/items/${id}`)
export const createItem = (data) => API.post('/items', data)
export const updateItem = (id, data) => API.put(`/items/${id}`, data)
export const deleteItem = (id) => API.delete(`/items/${id}`)
export const claimItem = (id) => API.patch(`/items/${id}/claim`)
export const uploadImage = (formData) =>
  API.post('/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
