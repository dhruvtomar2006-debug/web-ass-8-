import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className='page-container not-found-page'>
      <div className='card not-found-card'>
        <span className='not-found-code'>404</span>
        <h2>Page Not Found</h2>
        <p className='text-muted'>The page you are looking for does not exist or has been moved.</p>
        <Link to='/' className='btn btn-primary' style={{ marginTop: '16px' }}>Return to Homepage</Link>
      </div>
    </div>
  )
}

export default NotFound
