import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import RequestForm from '../components/RequestForm'
import { createRequest } from '../api/requestApi'

const NewRequest = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleCreate = (formData) => {
    setLoading(true)
    setError('')

    createRequest(formData)
      .then(() => {
        navigate('/my-requests')
      })
      .catch(err => {
        setError(err.message)
      })
      .finally(() => {
        setLoading(false)
      })
  }

  return (
    <div className='page-container'>
      <div className='form-page-box'>
        <div className='page-header'>
          <h1>Create Blood Request</h1>
          <p className='text-muted'>Submit a request for a patient in urgent need of blood</p>
        </div>

        <div className='card'>
          <RequestForm
            onSubmit={handleCreate}
            buttonText='Submit Request'
            loading={loading}
            error={error}
          />
        </div>
      </div>
    </div>
  )
}

export default NewRequest
