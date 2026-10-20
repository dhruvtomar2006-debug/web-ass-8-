import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register as registerApi } from '../api/authApi'

const GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

const Register = ({ onLogin }) => {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    bloodGroup: 'A+',
    dateOfBirth: '',
    city: '',
    phone: ''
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

    registerApi(form)
      .then(data => {
        onLogin(data.user, data.token)
        navigate('/profile')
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
      <div className='card auth-card register-card'>
        <div className='card-header'>
          <h2>Register as Donor</h2>
          <p className='text-muted'>Create your donor profile and help save lives</p>
        </div>

        {error && <div className='alert alert-error'>{error}</div>}

        <form onSubmit={handleSubmit} className='app-form'>
          <div className='form-group'>
            <label htmlFor='name'>Full Name</label>
            <input
              id='name'
              name='name'
              type='text'
              required
              placeholder='e.g. Rahul Sharma'
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className='form-row'>
            <div className='form-group'>
              <label htmlFor='email'>Email Address</label>
              <input
                id='email'
                name='email'
                type='email'
                required
                placeholder='rahul@example.com'
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className='form-group'>
              <label htmlFor='password'>Password (min 6 chars)</label>
              <input
                id='password'
                name='password'
                type='password'
                required
                minLength='6'
                placeholder='Create a strong password'
                value={form.password}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className='form-row'>
            <div className='form-group'>
              <label htmlFor='bloodGroup'>Blood Group</label>
              <select
                id='bloodGroup'
                name='bloodGroup'
                required
                value={form.bloodGroup}
                onChange={handleChange}
              >
                {GROUPS.map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>

            <div className='form-group'>
              <label htmlFor='dateOfBirth'>Date of Birth</label>
              <input
                id='dateOfBirth'
                name='dateOfBirth'
                type='date'
                required
                value={form.dateOfBirth}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className='form-row'>
            <div className='form-group'>
              <label htmlFor='city'>City</label>
              <input
                id='city'
                name='city'
                type='text'
                required
                placeholder='e.g. Mumbai'
                value={form.city}
                onChange={handleChange}
              />
            </div>

            <div className='form-group'>
              <label htmlFor='phone'>Phone (10 digits)</label>
              <input
                id='phone'
                name='phone'
                type='tel'
                pattern='[0-9]{10}'
                required
                placeholder='9876543210'
                value={form.phone}
                onChange={handleChange}
              />
            </div>
          </div>

          <button type='submit' disabled={loading} className='btn btn-primary btn-block'>
            {loading ? 'Creating Account...' : 'Complete Registration'}
          </button>
        </form>

        <div className='auth-footer'>
          <p>Already have an account? <Link to='/login'>Sign in here</Link></p>
        </div>
      </div>
    </div>
  )
}

export default Register
