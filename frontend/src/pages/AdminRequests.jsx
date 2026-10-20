import React, { useState, useEffect } from 'react'
import { getAllRequests, updateStatus } from '../api/requestApi'

const AdminRequests = () => {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionMsg, setActionMsg] = useState('')
  const [shortageInfo, setShortageInfo] = useState(null)

  const loadAll = () => {
    setLoading(true)
    getAllRequests()
      .then(setRequests)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadAll()
  }, [])

  const handleStatusChange = (id, newStatus, bloodGroup, units) => {
    setError('')
    setActionMsg('')
    setShortageInfo(null)

    updateStatus(id, newStatus)
      .then(res => {
        setActionMsg(`Request updated to ${newStatus}`)
        loadAll()
      })
      .catch(err => {
        if (err.status == 409) {
          setShortageInfo({
            bloodGroup,
            units,
            message: err.message,
            suggestions: (err.data && err.data.suggestions) || []
          })
        } else {
          setError(err.message)
        }
      })
  }

  const getStatusClass = (status) => {
    if (status == 'Approved') return 'pill-approved'
    if (status == 'Fulfilled') return 'pill-fulfilled'
    if (status == 'Rejected') return 'pill-rejected'
    return 'pill-pending'
  }

  if (loading) return <div className='page-container'><p className='state-msg'>Loading blood requests...</p></div>

  return (
    <div className='page-container'>
      <div className='page-header'>
        <h1>Blood Requests Management</h1>
        <p className='text-muted'>Review patient requests, authorize approval, and fulfill from blood inventory</p>
      </div>

      {actionMsg && <div className='alert alert-success'>{actionMsg}</div>}
      {error && <div className='alert alert-error'>{error}</div>}

      {shortageInfo && (
        <div className='alert alert-warning shortage-alert-box'>
          <h3>⚠️ Insufficient Stock for Fulfillment</h3>
          <p>
            Cannot fulfill request: required <strong>{shortageInfo.units} units</strong> of <strong>{shortageInfo.bloodGroup}</strong>, but stock is not enough.
          </p>

          <div className='suggestions-container'>
            <h4>Compatible Blood Groups Available:</h4>
            {shortageInfo.suggestions.length == 0 ? (
              <p className='text-muted'>No compatible blood groups currently have at least {shortageInfo.units} units available.</p>
            ) : (
              <ul className='suggestions-list'>
                {shortageInfo.suggestions.map(s => (
                  <li key={s.group}>
                    <span className='blood-pill'>{s.group}</span> has <strong>{s.units} units</strong> available in stock
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {requests.length == 0 ? (
        <div className='card empty-card'>
          <p className='empty-text'>No blood requests received yet.</p>
        </div>
      ) : (
        <div className='card table-card'>
          <table className='app-table'>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Group</th>
                <th>Units</th>
                <th>Hospital</th>
                <th>Required By</th>
                <th>Requested By</th>
                <th>Status</th>
                <th>Admin Actions</th>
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
                  <td>{r.createdBy ? r.createdBy.name : 'Unknown'}</td>
                  <td><span className={'status-pill ' + getStatusClass(r.status)}>{r.status}</span></td>
                  <td>
                    {r.status == 'Pending' && (
                      <div className='table-actions'>
                        <button
                          onClick={() => handleStatusChange(r._id, 'Approved', r.bloodGroup, r.units)}
                          className='btn-table-approve'
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleStatusChange(r._id, 'Rejected', r.bloodGroup, r.units)}
                          className='btn-table-reject'
                        >
                          Reject
                        </button>
                      </div>
                    )}

                    {r.status == 'Approved' && (
                      <div className='table-actions'>
                        <button
                          onClick={() => handleStatusChange(r._id, 'Fulfilled', r.bloodGroup, r.units)}
                          className='btn-table-fulfill'
                        >
                          Fulfill
                        </button>
                        <button
                          onClick={() => handleStatusChange(r._id, 'Rejected', r.bloodGroup, r.units)}
                          className='btn-table-reject'
                        >
                          Reject
                        </button>
                      </div>
                    )}

                    {(r.status == 'Fulfilled' || r.status == 'Rejected') && (
                      <span className='text-muted'>Final</span>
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

export default AdminRequests
