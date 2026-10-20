import React, { useState } from 'react'

const GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

const RequestForm = ({ initialData, onSubmit, buttonText, loading, error }) => {
  const [form, setForm] = useState({
    patientName: initialData && initialData.patientName ? initialData.patientName : '',
    bloodGroup: initialData && initialData.bloodGroup ? initialData.bloodGroup : 'A+',
    units: initialData && initialData.units ? initialData.units : 1,
    hospital: initialData && initialData.hospital ? initialData.hospital : '',
    requiredBy: initialData && initialData.requiredBy ? initialData.requiredBy : ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({
      ...form,
      [name]: value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit} className='app-form'>
      {error && <div className='alert alert-error'>{error}</div>}

      <div className='form-group'>
        <label htmlFor='patientName'>Patient Full Name</label>
        <input
          id='patientName'
          name='patientName'
          type='text'
          required
          placeholder='e.g. John Doe'
          value={form.patientName}
          onChange={handleChange}
        />
      </div>

      <div className='form-row'>
        <div className='form-group'>
          <label htmlFor='bloodGroup'>Blood Group Needed</label>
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
          <label htmlFor='units'>Units Required (Bags)</label>
          <input
            id='units'
            name='units'
            type='number'
            min='1'
            required
            value={form.units}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className='form-group'>
        <label htmlFor='hospital'>Hospital / Medical Center</label>
        <input
          id='hospital'
          name='hospital'
          type='text'
          required
          placeholder='e.g. Lilavati Hospital, Ward 4'
          value={form.hospital}
          onChange={handleChange}
        />
      </div>

      <div className='form-group'>
        <label htmlFor='requiredBy'>Required By Date</label>
        <input
          id='requiredBy'
          name='requiredBy'
          type='date'
          required
          value={form.requiredBy}
          onChange={handleChange}
        />
      </div>

      <button type='submit' disabled={loading} className='btn btn-primary btn-block'>
        {loading ? 'Submitting...' : buttonText || 'Submit Request'}
      </button>
    </form>
  )
}

export default RequestForm
