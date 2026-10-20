import { request } from './client'

export const createDonation = (data) => {
  return request('/donations', {
    method: 'POST',
    body: JSON.stringify(data)
  })
}

export const getMyDonations = () => {
  return request('/donations/my')
}

export const getAllDonations = () => {
  return request('/donations')
}
