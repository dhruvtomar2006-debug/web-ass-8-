import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getStock } from '../api/stockApi'

const AdminStock = () => {
  const [stock, setStock] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getStock()
      .then(setStock)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const totalUnits = stock.reduce((sum, item) => sum + item.units, 0)
  const lowStockCount = stock.filter(item => item.units < 5).length

  if (loading) return <div className='page-container'><p className='state-msg'>Loading blood inventory...</p></div>

  return (
    <div className='page-container'>
      <div className='page-header-flex'>
        <div>
          <h1>Blood Stock Inventory</h1>
          <p className='text-muted'>Real-time inventory levels across all 8 blood groups</p>
        </div>
        <div className='header-actions'>
          <Link to='/admin/donations/new' className='btn btn-primary'>+ Record Donation</Link>
        </div>
      </div>

      {error && <div className='alert alert-error'>{error}</div>}

      <div className='stats-overview-grid'>
        <div className='stat-summary-card'>
          <span className='stat-label'>Total Available Units</span>
          <span className='stat-number text-primary'>{totalUnits}</span>
          <span className='stat-help'>Bags in cold storage</span>
        </div>
        <div className='stat-summary-card'>
          <span className='stat-label'>Low Stock Alert</span>
          <span className={'stat-number ' + (lowStockCount > 0 ? 'text-danger' : 'text-success')}>{lowStockCount}</span>
          <span className='stat-help'>Groups with &lt; 5 units</span>
        </div>
      </div>

      <div className='stock-cards-grid'>
        {stock.map(item => {
          const isLow = item.units < 5
          return (
            <div key={item.group} className={'card stock-card ' + (isLow ? 'stock-low' : '')}>
              <div className='stock-card-top'>
                <span className='stock-group-label'>{item.group}</span>
                {isLow ? (
                  <span className='badge-pill pill-warning'>Low Stock</span>
                ) : (
                  <span className='badge-pill pill-success'>Adequate</span>
                )}
              </div>
              <div className='stock-units-display'>
                <span className='stock-units-num'>{item.units}</span>
                <span className='stock-units-label'>units</span>
              </div>
              <div className='stock-progress-bar-bg'>
                <div
                  className={'stock-progress-fill ' + (isLow ? 'fill-low' : 'fill-ok')}
                  style={{ width: Math.min(item.units * 5, 100) + '%' }}
                />
              </div>
              {isLow && (
                <Link to={'/admin/donors?bloodGroup=' + encodeURIComponent(item.group)} className='btn-stock-find'>
                  Find {item.group} Donors →
                </Link>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default AdminStock
