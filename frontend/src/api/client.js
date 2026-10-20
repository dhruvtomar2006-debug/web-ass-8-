const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api'

export const request = (path, options = {}) => {
  const token = localStorage.getItem('token')
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  }

  if (token) {
    headers['Authorization'] = 'Bearer ' + token
  }

  return fetch(BASE_URL + path, {
    ...options,
    headers
  }).then(async res => {
    const data = await res.json().catch(() => ({}))
    if (!res.ok) {
      const err = new Error(data.message || 'Request failed')
      err.status = res.status
      err.data = data
      throw err
    }
    return data
  })
}
