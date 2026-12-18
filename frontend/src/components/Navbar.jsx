import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate()

  const handleLogout = () => {
    onLogout()
    navigate('/login')
  }

  return (
    <header className='navbar-header'>
      <div className='navbar-container'>
        <div className='navbar-brand'>
          <NavLink to='/' className='brand-link'>
            <span className='brand-icon'>🩸</span>
            <span className='brand-text'>BloodBank Pro</span>
          </NavLink>
        </div>

        <nav className='navbar-links'>
          {!user && (
            <>
              <NavLink to='/login' className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>Login</NavLink>
              <NavLink to='/register' className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>Register</NavLink>
            </>
          )}

          {user && user.role == 'donor' && (
            <>
              <NavLink to='/profile' className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>My Profile</NavLink>
              <NavLink to='/my-donations' className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>My Donations</NavLink>
              <NavLink to='/requests/new' className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>New Request</NavLink>
              <NavLink to='/my-requests' className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>My Requests</NavLink>
            </>
          )}

          {user && user.role == 'admin' && (
            <>
              <NavLink to='/admin/dashboard' className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>Dashboard</NavLink>
              <NavLink to='/admin/donors' className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>Donors</NavLink>
              <NavLink to='/admin/donations/new' className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>Record Donation</NavLink>
              <NavLink to='/admin/stock' className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>Blood Stock</NavLink>
              <NavLink to='/admin/requests' className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>Requests</NavLink>
            </>
          )}
        </nav>

        {user && (
          <div className='navbar-user-actions'>
            <div className='user-badge-meta'>
              <span className='user-name'>{user.name}</span>
              <span className={'role-pill ' + (user.role == 'admin' ? 'role-admin' : 'role-donor')}>
                {user.role == 'admin' ? 'Admin' : user.bloodGroup}
              </span>
            </div>
            <NavLink to='/ai-assistant' className='nav-link'>AI Assistant</NavLink>
            <button onClick={handleLogout} className='btn-logout'>Logout</button>
          </div>
        )}
      </div>
    </header>
  )
}

export default Navbar
