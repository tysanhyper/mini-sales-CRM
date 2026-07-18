import './StatsBar.css'

const fmt = (val) => {
  if (val >= 100000) return `₹${(val / 100000).toFixed(1)}L`
  if (val >= 1000)   return `₹${(val / 1000).toFixed(1)}K`
  return `₹${val}`
}

function StatsBar({ leads }) {
  const total        = leads.length
  const pipeline     = leads.reduce((s, l) => s + (Number(l.dealValue) || 0), 0)
  const closedLeads  = leads.filter(l => l.stage === 'closed')
  const closedValue  = closedLeads.reduce((s, l) => s + (Number(l.dealValue) || 0), 0)
  const winRate      = total > 0 ? Math.round((closedLeads.length / total) * 100) : 0
  const hotLeads     = leads.filter(l => l.priority === 'hot').length

  const stats = [
    { icon: '💼', value: total,           label: 'Total Leads'   },
    { icon: '📈', value: fmt(pipeline),   label: 'Pipeline'      },
    { icon: '✅', value: fmt(closedValue),label: 'Closed Value'  },
    { icon: '🎯', value: `${winRate}%`,   label: 'Win Rate'      },
    { icon: '🔥', value: hotLeads,        label: 'Hot Leads'     },
  ]

  return (
    <div className="stats-bar">
      {stats.map((s, i) => (
        <div className="stat-card" key={i}>
          <span className="stat-icon">{s.icon}</span>
          <div className="stat-info">
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default StatsBar