import { request } from './client'

export const getStock = () => {
  return request('/stock')
}
