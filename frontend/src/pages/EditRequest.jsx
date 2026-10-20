import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import RequestForm from '../components/RequestForm'
import { getRequestById, updateRequest } from '../api/requestApi'

const EditRequest = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [request, setRequest] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    getRequestById(id)
      .then(setRequest)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  const handleUpdate = (formData) => {
    setSubmitting(true)
    setError('')

    updateRequest(id, formData)
      .then(() => {
        navigate('/my-requests')
      })
      .catch(err => {
        setError(err.message)
      })
      .finally(() => {
        setSubmitting(false)
      })
  }

  if (loading) return <div className='page-container'><p className='state-msg'>Loading request...</p></div>
  if (error && !request) return <div className='page-container'><div className='alert alert-error'>{error}</div></div>
  if (!request) return null

  if (request.status != 'Pending') {
    return (
      <div className='page-container'>
        <div className='card alert alert-warning'>
          <h3>Cannot Edit Request</h3>
          <p>This request is already marked as <strong>{request.status}</strong>. Only Pending requests can be edited.</p>
        </div>
      </div>
    )
  }

  return (
    <div className='page-container'>
      <div className='form-page-box'>
        <div className='page-header'>
          <h1>Edit Blood Request</h1>
          <p className='text-muted'>Update details for pending patient request</p>
        </div>

        <div className='card'>
          <RequestForm
            initialData={request}
            onSubmit={handleUpdate}
            buttonText='Save Changes'
            loading={submitting}
            error={error}
          />
        </div>
      </div>
    </div>
  )
}

export default EditRequest
