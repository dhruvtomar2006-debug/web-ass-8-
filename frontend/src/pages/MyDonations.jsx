import React, { useState, useEffect } from 'react'
import { getMyDonations } from '../api/donationApi'

const MyDonations = () => {
  const [donations, setDonations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getMyDonations()
      .then(setDonations)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className='page-container'><p className='state-msg'>Loading donations...</p></div>

  return (
    <div className='page-container'>
      <div className='page-header'>
        <h1>My Donations</h1>
        <p className='text-muted'>History of your blood donations at our blood bank</p>
      </div>

      {error && <div className='alert alert-error'>{error}</div>}

      {donations.length == 0 ? (
        <div className='card empty-card'>
          <p className='empty-text'>You have not made any donations yet.</p>
          <p className='text-muted'>When an admin records your donation at the clinic, it will appear here.</p>
        </div>
      ) : (
        <div className='card table-card'>
          <table className='app-table'>
            <thead>
              <tr>
                <th>Date</th>
                <th>Blood Group</th>
                <th>Units Donated</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {donations.map(d => (
                <tr key={d._id}>
                  <td><strong>{d.date}</strong></td>
                  <td><span className='blood-pill'>{d.bloodGroup}</span></td>
                  <td>{d.units} {d.units == 1 ? 'unit' : 'units'}</td>
                  <td><span className='status-pill pill-fulfilled'>Recorded</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default MyDonations
