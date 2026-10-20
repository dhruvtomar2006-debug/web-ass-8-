import { request } from './client'

export const getDashboard = () => {
  return request('/dashboard')
}

export const getSettings = () => {
  return request('/settings')
}

export const updateSettings = (data) => {
  return request('/settings', {
    method: 'PUT',
    body: JSON.stringify(data)
  })
}
