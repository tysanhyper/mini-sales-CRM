import { useState } from 'react'
import './AddLeadModal.css'

function AddLeadModal({ onAdd, onClose, stageName }) {
  const [form, setForm] = useState({
    name: '', company: '', email: '',
    phone: '', notes: '', priority: 'warm', dealValue: ''
  })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim())    e.name    = 'Name is required'
    if (!form.company.trim()) e.company = 'Company is required'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    onAdd({ ...form, dealValue: Number(form.dealValue) || 0 })
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>Add New Lead</h2>
            <p>Adding to: {stageName}</p>
          </div>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-row">
            <div className="form-group">
              <label>Name *</label>
              <input name="name" value={form.name} onChange={handleChange}
                placeholder="Raj Mehta" className={errors.name ? 'error' : ''} />
              {errors.name && <span className="error-msg">{errors.name}</span>}
            </div>
            <div className="form-group">
              <label>Company *</label>
              <input name="company" value={form.company} onChange={handleChange}
                placeholder="TechCorp" className={errors.company ? 'error' : ''} />
              {errors.company && <span className="error-msg">{errors.company}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Email</label>
              <input name="email" type="email" value={form.email}
                onChange={handleChange} placeholder="raj@example.com" />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input name="phone" value={form.phone}
                onChange={handleChange} placeholder="9876543210" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Priority</label>
              <select name="priority" value={form.priority} onChange={handleChange}>
                <option value="hot">🔥 Hot</option>
                <option value="warm">☀️ Warm</option>
                <option value="cold">❄️ Cold</option>
              </select>
            </div>
            <div className="form-group">
              <label>Deal Value (₹)</label>
              <input name="dealValue" type="number" value={form.dealValue}
                onChange={handleChange} placeholder="e.g. 50000" />
            </div>
          </div>

          <div className="form-group">
            <label>Notes</label>
            <textarea name="notes" value={form.notes} onChange={handleChange}
              placeholder="Any context about this lead..." rows={3} />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-submit">Add Lead</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddLeadModal