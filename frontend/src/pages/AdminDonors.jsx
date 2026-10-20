import React, { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { getDonors } from '../api/donorApi'

const GROUPS = ['All', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

const AdminDonors = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const bloodGroupParam = searchParams.get('bloodGroup') || ''
  const cityParam = searchParams.get('city') || ''

  const [bloodGroup, setBloodGroup] = useState(bloodGroupParam)
  const [city, setCity] = useState(cityParam)
  const [donors, setDonors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchDonors = (bg, c) => {
    setLoading(true)
    setError('')
    getDonors(bg == 'All' ? '' : bg, c)
      .then(setDonors)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    fetchDonors(bloodGroupParam, cityParam)
  }, [bloodGroupParam, cityParam])

  const handleSearch = (e) => {
    e.preventDefault()
    const nextParams = {}
    if (bloodGroup && bloodGroup != 'All') nextParams.bloodGroup = bloodGroup
    if (city.trim()) nextParams.city = city.trim()
    setSearchParams(nextParams)
  }

  const handleReset = () => {
    setBloodGroup('')
    setCity('')
    setSearchParams({})
  }

  return (
    <div className='page-container'>
      <div className='page-header'>
        <h1>Eligible Donors Directory</h1>
        <p className='text-muted'>Search verified eligible donors ready to donate blood by group and city</p>
      </div>

      <div className='card filter-card'>
        <form onSubmit={handleSearch} className='filter-form'>
          <div className='form-group'>
            <label htmlFor='filterGroup'>Blood Group</label>
            <select
              id='filterGroup'
              value={bloodGroup}
              onChange={(e) => setBloodGroup(e.target.value)}
            >
              {GROUPS.map(g => (
                <option key={g} value={g == 'All' ? '' : g}>{g}</option>
              ))}
            </select>
          </div>

          <div className='form-group'>
            <label htmlFor='filterCity'>City</label>
            <input
              id='filterCity'
              type='text'
              placeholder='e.g. Mumbai'
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>

          <div className='filter-buttons'>
            <button type='submit' className='btn btn-primary'>Search</button>
            <button type='button' onClick={handleReset} className='btn btn-secondary'>Reset</button>
          </div>
        </form>
      </div>

      {loading && <p className='state-msg'>Searching eligible donors...</p>}
      {error && <div className='alert alert-error'>{error}</div>}

      {!loading && donors.length == 0 ? (
        <div className='card empty-card'>
          <p className='empty-text'>No eligible donors found matching your search criteria.</p>
          <p className='text-muted'>Try removing filters or searching a different city/blood group.</p>
        </div>
      ) : (
        <div className='card table-card'>
          <table className='app-table'>
            <thead>
              <tr>
                <th>Donor Name</th>
                <th>Blood Group</th>
                <th>City</th>
                <th>Phone</th>
                <th>Last Donation</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {donors.map(d => (
                <tr key={d._id}>
                  <td><strong>{d.name}</strong></td>
                  <td><span className='blood-pill'>{d.bloodGroup}</span></td>
                  <td>{d.city}</td>
                  <td>{d.phone}</td>
                  <td>{d.lastDonationDate || 'Never'}</td>
                  <td><span className='status-pill pill-eligible'>Eligible</span></td>
                  <td>
                    <div className='table-actions'>
                      <Link to={'/admin/donors/' + d._id} className='btn-table-view'>Details</Link>
                      <Link to={'/admin/donations/new?donorId=' + d._id} className='btn-table-action'>+ Donate</Link>
                    </div>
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

export default AdminDonors
