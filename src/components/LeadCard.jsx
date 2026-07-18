import { useState } from 'react'
import './LeadCard.css'

const PRIORITY = {
  hot:  { label: '🔥 Hot',  color: '#ff6b6b' },
  warm: { label: '☀️ Warm', color: '#f59e0b' },
  cold: { label: '❄️ Cold', color: '#6366f1' },
}

const fmt = (val) => {
  if (!val || val === 0) return null
  if (val >= 100000) return `₹${(val / 100000).toFixed(1)}L`
  if (val >= 1000)   return `₹${(val / 1000).toFixed(1)}K`
  return `₹${val}`
}

function LeadCard({ lead, onMove, onDelete, stages, currentStage, onDragStart, onDragEnd, isDragging }) {
  const [showActions, setShowActions] = useState(false)
  const otherStages  = stages.filter(s => s.id !== currentStage)
  const priority     = PRIORITY[lead.priority] || PRIORITY.warm
  const dealDisplay  = fmt(lead.dealValue)

  return (
    <div
      className={`lead-card ${isDragging ? 'is-dragging' : ''}`}
      draggable
      onDragStart={(e) => onDragStart(e, lead.id)}
      onDragEnd={onDragEnd}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="drag-grip">⠿</div>

      <div className="card-top">
        <div className="card-main">
          <div className="lead-avatar"
            style={{ background: `linear-gradient(135deg, ${priority.color}cc, ${priority.color}66)` }}>
            {lead.name.charAt(0).toUpperCase()}
          </div>
          <div className="lead-info">
            <h3 className="lead-name">{lead.name}</h3>
            <p className="lead-company">🏢 {lead.company}</p>
          </div>
        </div>

        <div className="card-badges">
          <span className="priority-badge"
            style={{ color: priority.color, borderColor: priority.color + '40', background: priority.color + '12' }}>
            {priority.label}
          </span>
          {dealDisplay && <span className="deal-badge">{dealDisplay}</span>}
        </div>
      </div>

      <div className="card-details">
        {lead.email && <p className="detail-item">📧 {lead.email}</p>}
        {lead.phone && <p className="detail-item">📞 {lead.phone}</p>}
        {lead.notes && <p className="detail-item notes">📝 {lead.notes}</p>}
      </div>

      {showActions && !isDragging && (
        <div className="card-actions">
          <div className="move-section">
            <span className="move-label">Move to:</span>
            {otherStages.map(s => (
              <button key={s.id} className="move-btn"
                style={{ borderColor: s.color + '80', color: s.color, background: s.color + '10' }}
                onClick={() => onMove(lead.id, s.id)}>
                {s.label}
              </button>
            ))}
          </div>
          <button className="delete-btn" onClick={() => onDelete(lead.id)}>
            🗑️ Remove
          </button>
        </div>
      )}
    </div>
  )
}

export default LeadCard