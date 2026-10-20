import { request } from './client'

export const createRequest = (data) => {
  return request('/requests', {
    method: 'POST',
    body: JSON.stringify(data)
  })
}

export const getMyRequests = () => {
  return request('/requests/my')
}

export const getAllRequests = () => {
  return request('/requests')
}

export const getRequestById = (id) => {
  return request('/requests/' + id)
}

export const updateRequest = (id, data) => {
  return request('/requests/' + id, {
    method: 'PUT',
    body: JSON.stringify(data)
  })
}

export const deleteRequest = (id) => {
  return request('/requests/' + id, {
    method: 'DELETE'
  })
}

export const updateStatus = (id, status) => {
  return request('/requests/' + id + '/status', {
    method: 'PATCH',
    body: JSON.stringify({ status })
  })
}
