import { useState } from 'react'
import RakhiPortrait from './RakhiPortrait'
import './peelo-ar.css'

export default function WorkWithRakhiForm({ onBack, onSubmit }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    city: '',
    reason: '',
    agreed: false,
  })

  const update = (field) => (e) => {
    const value = field === 'agreed' ? e.target.checked : e.target.value
    setForm((f) => ({ ...f, [field]: value }))
  }

  const valid =
    form.name.trim() &&
    form.email.trim() &&
    form.mobile.trim() &&
    form.city.trim() &&
    form.reason.trim() &&
    form.agreed

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!valid) return
    onSubmit?.(form)
  }

  return (
    <form className="peelo-form-sheet" onSubmit={handleSubmit}>
      <div className="peelo-form-sheet__header">
        <div>
          <button type="button" className="peelo-ar-icon-btn" onClick={onBack} aria-label="Back">
            ←
          </button>
          <h1 className="peelo-form-sheet__title">Work With Rakhi</h1>
        </div>
        <RakhiPortrait className="peelo-form-sheet__rakhi" />
      </div>

      <div className="peelo-form-field">
        <label htmlFor="peelo-name">Full Name</label>
        <input id="peelo-name" type="text" value={form.name} onChange={update('name')} placeholder="Your name" required />
      </div>

      <div className="peelo-form-field">
        <label htmlFor="peelo-email">Email Address</label>
        <input id="peelo-email" type="email" value={form.email} onChange={update('email')} placeholder="you@email.com" required />
      </div>

      <div className="peelo-form-field">
        <label htmlFor="peelo-mobile">Mobile Number</label>
        <input id="peelo-mobile" type="tel" value={form.mobile} onChange={update('mobile')} placeholder="+91" required />
      </div>

      <div className="peelo-form-field">
        <label htmlFor="peelo-city">City</label>
        <input id="peelo-city" type="text" value={form.city} onChange={update('city')} placeholder="Your city" required />
      </div>

      <div className="peelo-form-field">
        <label htmlFor="peelo-reason">Why do you want to work with Rakhi?</label>
        <textarea id="peelo-reason" value={form.reason} onChange={update('reason')} placeholder="Tell us..." required />
      </div>

      <label className="peelo-form-check">
        <input type="checkbox" checked={form.agreed} onChange={update('agreed')} />
        <span>I agree to the Terms &amp; Conditions</span>
      </label>

      <button type="submit" className="peelo-form-submit" disabled={!valid}>
        Submit
      </button>
    </form>
  )
}
