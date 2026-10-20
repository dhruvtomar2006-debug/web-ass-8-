import { request } from './client'

export const getDonors = (bloodGroup, city) => {
  const params = new URLSearchParams()
  if (bloodGroup) params.append('bloodGroup', bloodGroup)
  if (city) params.append('city', city)
  const query = params.toString() ? '?' + params.toString() : ''
  return request('/donors' + query)
}

export const getDonorById = (id) => {
  return request('/donors/' + id)
}
