import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getMe } from '../api/authApi'
import EligibilityBadge from '../components/EligibilityBadge'

const Profile = () => {
  const [profile, setProfile] = useState(null)
  const [eligibility, setEligibility] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getMe()
      .then(data => {
        setProfile(data.user)
        setEligibility(data.eligibility)
      })
      .catch(err => {
        setError(err.message)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  if (loading) return <div className='page-container'><p className='state-msg'>Loading profile...</p></div>
  if (error) return <div className='page-container'><div className='alert alert-error'>{error}</div></div>
  if (!profile) return null

  return (
    <div className='page-container'>
      <div className='page-header'>
        <h1>Donor Profile</h1>
        <p className='text-muted'>Manage your personal donor record and donation status</p>
      </div>

      <div className='profile-grid'>
        <div className='card profile-card'>
          <div className='profile-card-header'>
            <div className='blood-group-circle'>
              {profile.bloodGroup}
            </div>
            <div>
              <h2>{profile.name}</h2>
              <span className='role-pill role-donor'>{profile.role.toUpperCase()}</span>
            </div>
          </div>

          <div className='profile-details-list'>
            <div className='detail-item'>
              <span className='detail-label'>Email:</span>
              <span className='detail-value'>{profile.email}</span>
            </div>
            <div className='detail-item'>
              <span className='detail-label'>Phone:</span>
              <span className='detail-value'>{profile.phone}</span>
            </div>
            <div className='detail-item'>
              <span className='detail-label'>City:</span>
              <span className='detail-value'>{profile.city}</span>
            </div>
            <div className='detail-item'>
              <span className='detail-label'>Date of Birth:</span>
              <span className='detail-value'>{profile.dateOfBirth}</span>
            </div>
            <div className='detail-item'>
              <span className='detail-label'>Last Donation Date:</span>
              <span className='detail-value'>{profile.lastDonationDate || 'No record yet'}</span>
            </div>
          </div>
        </div>

        <div className='card eligibility-card'>
          <h2>Donation Eligibility Status</h2>
          <EligibilityBadge eligibility={eligibility} />

          <div className='quick-actions-box'>
            <h3>Quick Actions</h3>
            <div className='action-buttons'>
              <Link to='/my-donations' className='btn btn-secondary'>View My Donations</Link>
              <Link to='/requests/new' className='btn btn-primary'>Request Blood</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
