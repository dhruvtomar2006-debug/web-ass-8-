import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getMyRequests, deleteRequest } from '../api/requestApi'

const MyRequests = () => {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadRequests = () => {
    setLoading(true)
    getMyRequests()
      .then(setRequests)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadRequests()
  }, [])

  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this pending request?')) {
      return
    }
    deleteRequest(id)
      .then(() => {
        setRequests(requests.filter(r => r._id != id))
      })
      .catch(err => {
        alert(err.message)
      })
  }

  const getStatusClass = (status) => {
    if (status == 'Approved') return 'pill-approved'
    if (status == 'Fulfilled') return 'pill-fulfilled'
    if (status == 'Rejected') return 'pill-rejected'
    return 'pill-pending'
  }

  if (loading) return <div className='page-container'><p className='state-msg'>Loading requests...</p></div>

  return (
    <div className='page-container'>
      <div className='page-header-flex'>
        <div>
          <h1>My Blood Requests</h1>
          <p className='text-muted'>Track requests you submitted and their fulfillment status</p>
        </div>
        <Link to='/requests/new' className='btn btn-primary'>+ New Request</Link>
      </div>

      {error && <div className='alert alert-error'>{error}</div>}

      {requests.length == 0 ? (
        <div className='card empty-card'>
          <p className='empty-text'>No blood requests submitted yet.</p>
          <Link to='/requests/new' className='btn btn-secondary'>Create First Request</Link>
        </div>
      ) : (
        <div className='card table-card'>
          <table className='app-table'>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Blood Group</th>
                <th>Units</th>
                <th>Hospital</th>
                <th>Required By</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map(r => (
                <tr key={r._id}>
                  <td><strong>{r.patientName}</strong></td>
                  <td><span className='blood-pill'>{r.bloodGroup}</span></td>
                  <td>{r.units}</td>
                  <td>{r.hospital}</td>
                  <td>{r.requiredBy}</td>
                  <td><span className={'status-pill ' + getStatusClass(r.status)}>{r.status}</span></td>
                  <td>
                    {r.status == 'Pending' ? (
                      <div className='table-actions'>
                        <Link to={'/my-requests/' + r._id + '/edit'} className='btn-table-edit'>Edit</Link>
                        <button onClick={() => handleDelete(r._id)} className='btn-table-delete'>Delete</button>
                      </div>
                    ) : (
                      <span className='text-muted'>Locked</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default MyRequests
