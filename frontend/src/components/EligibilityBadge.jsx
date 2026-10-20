import React from 'react'

const EligibilityBadge = ({ eligibility }) => {
  if (!eligibility) return null

  if (eligibility.eligible) {
    return (
      <div className='badge-box badge-success'>
        <span className='status-pill pill-eligible'>Eligible to Donate</span>
        <p className='badge-subtext'>Next eligible date: <strong>{eligibility.nextEligibleDate || 'Today'}</strong></p>
      </div>
    )
  }

  return (
    <div className='badge-box badge-warning'>
      <span className='status-pill pill-ineligible'>Not Eligible</span>
      {eligibility.reason && <p className='badge-reason'>{eligibility.reason}</p>}
      {eligibility.nextEligibleDate && (
        <p className='badge-subtext'>Next eligible date: <strong>{eligibility.nextEligibleDate}</strong></p>
      )}
    </div>
  )
}

export default EligibilityBadge
