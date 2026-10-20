import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login as loginApi } from '../api/authApi'

const Login = ({ onLogin }) => {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    email: '',
    password: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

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

    loginApi(form)
      .then(data => {
        onLogin(data.user, data.token)
        if (data.user.role == 'admin') {
          navigate('/admin/dashboard')
        } else {
          navigate('/profile')
        }
      })
      .catch(err => {
        setError(err.message)
      })
      .finally(() => {
        setLoading(false)
      })
  }

  return (
    <div className='auth-page'>
      <div className='card auth-card'>
        <div className='card-header'>
          <h2>Welcome Back</h2>
          <p className='text-muted'>Sign in to your Blood Bank account</p>
        </div>

        {error && <div className='alert alert-error'>{error}</div>}

        <form onSubmit={handleSubmit} className='app-form'>
          <div className='form-group'>
            <label htmlFor='email'>Email Address</label>
            <input
              id='email'
              name='email'
              type='email'
              required
              placeholder='name@example.com'
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className='form-group'>
            <label htmlFor='password'>Password</label>
            <input
              id='password'
              name='password'
              type='password'
              required
              placeholder='Enter your password'
              value={form.password}
              onChange={handleChange}
            />
          </div>

          <button type='submit' disabled={loading} className='btn btn-primary btn-block'>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className='auth-footer'>
          <p>Don't have an account? <Link to='/register'>Register as a Donor</Link></p>
          <div className='demo-credentials'>
            <p className='demo-title'>Demo Accounts:</p>
            <p>Admin: <code>admin@bloodbank.org</code> / <code>password123</code></p>
            <p>Donor: <code>rahul@example.com</code> / <code>password123</code></p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
