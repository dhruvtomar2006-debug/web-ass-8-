import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getDashboard, getSettings, updateSettings } from '../api/dashboardApi'

const AdminDashboard = () => {
  const [dashboard, setDashboard] = useState(null)
  const [donationGap, setDonationGap] = useState(90)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [settingsMsg, setSettingsMsg] = useState('')
  const [savingSettings, setSavingSettings] = useState(false)

  const loadData = () => {
    setLoading(true)
    Promise.all([getDashboard(), getSettings()])
      .then(([dashData, settData]) => {
        setDashboard(dashData)
        if (settData && settData.donationGap) {
          setDonationGap(settData.donationGap)
        }
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleUpdateGap = (e) => {
    e.preventDefault()
    setSavingSettings(true)
    setSettingsMsg('')
    setError('')

    updateSettings({ donationGap: Number(donationGap) })
      .then(res => {
        setSettingsMsg('Donation gap successfully updated to ' + res.donationGap + ' days')
      })
      .catch(err => {
        setError(err.message)
      })
      .finally(() => {
        setSavingSettings(false)
      })
  }

  if (loading) return <div className='page-container'><p className='state-msg'>Loading dashboard metrics...</p></div>
  if (error && !dashboard) return <div className='page-container'><div className='alert alert-error'>{error}</div></div>
  if (!dashboard) return null

  const totalUnits = dashboard.stock.reduce((acc, curr) => acc + curr.units, 0)

  return (
    <div className='page-container'>
      <div className='page-header'>
        <h1>Clinic Administration Dashboard</h1>
        <p className='text-muted'>Operational overview of blood inventory, donor eligibility rules, and pending patient requests</p>
      </div>

      <div className='metric-cards-grid'>
        <div className='card metric-card'>
          <div className='metric-top'>
            <span className='metric-title'>Total Blood Units</span>
            <span className='metric-icon'>🩸</span>
          </div>
          <div className='metric-value text-primary'>{totalUnits}</div>
          <span className='metric-hint'>Units across all groups</span>
        </div>

        <div className='card metric-card'>
          <div className='metric-top'>
            <span className='metric-title'>Pending Requests</span>
            <span className='metric-icon'>⏳</span>
          </div>
          <div className='metric-value text-warning'>{dashboard.pendingRequests}</div>
          <Link to='/admin/requests' className='metric-link'>Review Requests →</Link>
        </div>

        <div className='card metric-card'>
          <div className='metric-top'>
            <span className='metric-title'>Donations This Month</span>
            <span className='metric-icon'>📅</span>
          </div>
          <div className='metric-value text-success'>{dashboard.donationsThisMonth}</div>
          <span className='metric-hint'>Logged sessions</span>
        </div>

        <div className='card metric-card'>
          <div className='metric-top'>
            <span className='metric-title'>Low Stock Groups</span>
            <span className='metric-icon'>⚠️</span>
          </div>
          <div className={'metric-value ' + (dashboard.lowStock.length > 0 ? 'text-danger' : 'text-success')}>
            {dashboard.lowStock.length}
          </div>
          <Link to='/admin/stock' className='metric-link'>View Inventory →</Link>
        </div>
      </div>

      {dashboard.lowStock.length > 0 && (
        <div className='card alert alert-warning' style={{ marginTop: '24px' }}>
          <h3>⚠️ Critical Blood Stock Alert (&lt; 5 units)</h3>
          <p className='mb-2'>The following blood groups are running low. Immediate donor outreach is recommended:</p>
          <div className='low-stock-badges-list'>
            {dashboard.lowStock.map(item => (
              <div key={item.group} className='low-stock-item'>
                <span className='blood-pill'>{item.group}</span>
                <span className='low-stock-units'>{item.units} units left</span>
                <Link to={'/admin/donors?bloodGroup=' + encodeURIComponent(item.group)} className='btn-small-find'>
                  Find Donors
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className='dashboard-split-grid'>
        <div className='card'>
          <div className='card-header-simple'>
            <h3>Blood Inventory Levels (All 8 Groups)</h3>
            <Link to='/admin/stock' className='link-clean'>Full View</Link>
          </div>
          <div className='stock-bars-container'>
            {dashboard.stock.map(item => {
              const isLow = item.units < 5
              return (
                <div key={item.group} className='stock-bar-row'>
                  <div className='stock-bar-meta'>
                    <span className='blood-pill'>{item.group}</span>
                    <span className='stock-bar-count'>{item.units} units</span>
                  </div>
                  <div className='stock-bar-track'>
                    <div
                      className={'stock-bar-fill ' + (isLow ? 'bar-low' : 'bar-normal')}
                      style={{ width: Math.min(item.units * 5, 100) + '%' }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className='card'>
          <div className='card-header-simple'>
            <h3>Eligibility Configuration</h3>
          </div>
          <p className='text-muted mb-3'>
            Configure the required waiting interval between donations. The system enforces this rule for all donor eligibility calculations.
          </p>

          {settingsMsg && <div className='alert alert-success'>{settingsMsg}</div>}
          {error && <div className='alert alert-error'>{error}</div>}

          <form onSubmit={handleUpdateGap} className='app-form'>
            <div className='form-group'>
              <label htmlFor='donationGap'>Donation Gap (Days between donations, 30–365)</label>
              <input
                id='donationGap'
                type='number'
                min='30'
                max='365'
                required
                value={donationGap}
                onChange={(e) => setDonationGap(e.target.value)}
              />
            </div>
            <button type='submit' disabled={savingSettings} className='btn btn-primary'>
              {savingSettings ? 'Saving...' : 'Update Donation Gap'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
