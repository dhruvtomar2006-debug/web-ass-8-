import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getDonorById } from '../api/donorApi'
import EligibilityBadge from '../components/EligibilityBadge'

const AdminDonorDetails = () => {
  const { id } = useParams()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getDonorById(id)
      .then(setData)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className='page-container'><p className='state-msg'>Loading donor profile...</p></div>
  if (error) return <div className='page-container'><div className='alert alert-error'>{error}</div></div>
  if (!data) return null

  const { donor, eligibility, donations } = data

  return (
    <div className='page-container'>
      <div className='page-header-flex'>
        <div>
          <h1>Donor Overview</h1>
          <p className='text-muted'>Detailed record and historical donations for {donor.name}</p>
        </div>
        <div className='header-actions'>
          <Link to='/admin/donors' className='btn btn-secondary'>← Back to Donors</Link>
          <Link to={'/admin/donations/new?donorId=' + donor._id} className='btn btn-primary'>Record Donation</Link>
        </div>
      </div>

      <div className='profile-grid'>
        <div className='card profile-card'>
          <div className='profile-card-header'>
            <div className='blood-group-circle'>
              {donor.bloodGroup}
            </div>
            <div>
              <h2>{donor.name}</h2>
              <span className='role-pill role-donor'>{donor.city}</span>
            </div>
          </div>

          <div className='profile-details-list'>
            <div className='detail-item'>
              <span className='detail-label'>Email:</span>
              <span className='detail-value'>{donor.email}</span>
            </div>
            <div className='detail-item'>
              <span className='detail-label'>Phone:</span>
              <span className='detail-value'>{donor.phone}</span>
            </div>
            <div className='detail-item'>
              <span className='detail-label'>Date of Birth:</span>
              <span className='detail-value'>{donor.dateOfBirth}</span>
            </div>
            <div className='detail-item'>
              <span className='detail-label'>Last Donation Date:</span>
              <span className='detail-value'>{donor.lastDonationDate || 'No record yet'}</span>
            </div>
          </div>
        </div>

        <div className='card eligibility-card'>
          <h2>Eligibility Verification</h2>
          <EligibilityBadge eligibility={eligibility} />
        </div>
      </div>

      <div className='card table-card' style={{ marginTop: '24px' }}>
        <div className='card-header-simple'>
          <h3>Donation History ({donations.length})</h3>
        </div>

        {donations.length == 0 ? (
          <p className='empty-text'>No past donations recorded for this donor.</p>
        ) : (
          <table className='app-table'>
            <thead>
              <tr>
                <th>Date</th>
                <th>Blood Group</th>
                <th>Units</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {donations.map(don => (
                <tr key={don._id}>
                  <td><strong>{don.date}</strong></td>
                  <td><span className='blood-pill'>{don.bloodGroup}</span></td>
                  <td>{don.units} {don.units == 1 ? 'unit' : 'units'}</td>
                  <td><span className='status-pill pill-fulfilled'>Recorded</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default AdminDonorDetails
