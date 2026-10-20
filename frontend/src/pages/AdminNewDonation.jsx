import React, { useState, useEffect } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { createDonation } from '../api/donationApi'
import { getDonors } from '../api/donorApi'

const AdminNewDonation = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const preselectedDonorId = searchParams.get('donorId') || ''

  const [donors, setDonors] = useState([])
  const [form, setForm] = useState({
    donorId: preselectedDonorId,
    units: 1,
    date: new Date().toLocaleDateString('en-CA')
  })
  const [loading, setLoading] = useState(false)
  const [fetchingDonors, setFetchingDonors] = useState(true)
  const [error, setError] = useState('')
  const [nextEligibleDate, setNextEligibleDate] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    getDonors()
      .then(setDonors)
      .catch(err => setError(err.message))
      .finally(() => setFetchingDonors(false))
  }, [])

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setNextEligibleDate('')
    setSuccess('')

    createDonation(form)
      .then(res => {
        setSuccess('Donation recorded successfully! Blood stock updated.')
        setTimeout(() => {
          navigate('/admin/stock')
        }, 1500)
      })
      .catch(err => {
        setError(err.message)
        if (err.data && err.data.nextEligibleDate) {
          setNextEligibleDate(err.data.nextEligibleDate)
        }
      })
      .finally(() => {
        setLoading(false)
      })
  }

  const selectedDonor = donors.find(d => d._id == form.donorId)

  return (
    <div className='page-container'>
      <div className='form-page-box'>
        <div className='page-header'>
          <h1>Record Blood Donation</h1>
          <p className='text-muted'>Log a donation session from an eligible donor into clinic inventory</p>
        </div>

        <div className='card'>
          {success && <div className='alert alert-success'>{success}</div>}
          {error && (
            <div className='alert alert-error'>
              <p><strong>Eligibility Rule Failed:</strong> {error}</p>
              {nextEligibleDate && (
                <p className='mt-1'>Next eligible date: <strong>{nextEligibleDate}</strong></p>
              )}
            </div>
          )}

          <form onSubmit={handleSubmit} className='app-form'>
            <div className='form-group'>
              <label htmlFor='donorId'>Select Eligible Donor</label>
              {fetchingDonors ? (
                <p className='text-muted'>Loading eligible donors...</p>
              ) : (
                <select
                  id='donorId'
                  name='donorId'
                  required
                  value={form.donorId}
                  onChange={handleChange}
                >
                  <option value=''>-- Choose an eligible donor --</option>
                  {donors.map(d => (
                    <option key={d._id} value={d._id}>
                      {d.name} ({d.bloodGroup}) — {d.city}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {selectedDonor && (
              <div className='donor-preview-box'>
                <p>Selected: <strong>{selectedDonor.name}</strong> | Group: <span className='blood-pill'>{selectedDonor.bloodGroup}</span> | Phone: {selectedDonor.phone}</p>
              </div>
            )}

            <div className='form-row'>
              <div className='form-group'>
                <label htmlFor='units'>Units Donated (1–10 bags)</label>
                <input
                  id='units'
                  name='units'
                  type='number'
                  min='1'
                  max='10'
                  required
                  value={form.units}
                  onChange={handleChange}
                />
              </div>

              <div className='form-group'>
                <label htmlFor='date'>Donation Date</label>
                <input
                  id='date'
                  name='date'
                  type='date'
                  required
                  value={form.date}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className='form-actions-row'>
              <button type='submit' disabled={loading || !form.donorId} className='btn btn-primary btn-block'>
                {loading ? 'Recording Donation...' : 'Record Donation & Update Stock'}
              </button>
              <Link to='/admin/donors' className='btn btn-secondary'>Find Donors</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AdminNewDonation
