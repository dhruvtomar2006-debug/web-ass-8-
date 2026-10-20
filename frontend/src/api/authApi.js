import { request } from './client'

export const login = (data) => {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(data)
  })
}

export const register = (data) => {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(data)
  })
}

export const getMe = () => {
  return request('/auth/me')
}
