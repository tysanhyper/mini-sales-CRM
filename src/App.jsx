import { useState, useEffect } from 'react'
import Column from './components/Column'
import AddLeadModal from './components/AddLeadModal'
import StatsBar from './components/StatsBar'
import './App.css'

const STAGES = [
  { id: 'cold',      label: '❄️ Cold',      color: '#6366f1' },
  { id: 'contacted', label: '📧 Contacted', color: '#f59e0b' },
  { id: 'meeting',   label: '🤝 Meeting',   color: '#8b5cf6' },
  { id: 'closed',    label: '✅ Closed',    color: '#10b981' },
]

const SAMPLE_LEADS = [
  { id: 1, name: 'Raj Mehta',  company: 'TechCorp',  email: 'raj@techcorp.com',  phone: '9876543210', stage: 'cold',      notes: 'Met at conference',            priority: 'hot',  dealValue: 50000  },
  { id: 2, name: 'Sara Khan',  company: 'StartupX',  email: 'sara@startupx.com', phone: '9123456789', stage: 'contacted', notes: 'Interested in enterprise plan', priority: 'warm', dealValue: 120000 },
  { id: 3, name: 'John Doe',   company: 'MegaInc',   email: 'john@megainc.com',  phone: '9988776655', stage: 'meeting',   notes: 'Demo scheduled for Friday',     priority: 'hot',  dealValue: 250000 },
]

function App() {
  const [leads, setLeads] = useState(() => {
    const saved = localStorage.getItem('crm-leads')
    return saved ? JSON.parse(saved) : SAMPLE_LEADS
  })
  const [isModalOpen,  setIsModalOpen]  = useState(false)
  const [activeStage,  setActiveStage]  = useState('cold')
  const [search,       setSearch]       = useState('')
  const [draggedId,    setDraggedId]    = useState(null)
  const [dragOverStage,setDragOverStage]= useState(null)

  useEffect(() => {
    localStorage.setItem('crm-leads', JSON.stringify(leads))
  }, [leads])

  const filteredLeads = leads.filter(lead =>
    lead.name.toLowerCase().includes(search.toLowerCase()) ||
    lead.company.toLowerCase().includes(search.toLowerCase())
  )

  const addLead    = (data)           => { setLeads([...leads, { id: Date.now(), ...data, stage: activeStage }]); setIsModalOpen(false) }
  const moveLead   = (leadId, stage)  => setLeads(leads.map(l => l.id === leadId ? { ...l, stage } : l))
  const deleteLead = (leadId)         => setLeads(leads.filter(l => l.id !== leadId))
  const openModal  = (stageId)        => { setActiveStage(stageId); setIsModalOpen(true) }

  const handleDragStart = (e, leadId) => {
    console.log("🟢 DRAG START: Lead ID =", leadId)
    setDraggedId(leadId)
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', leadId.toString())
  }
  
  const handleDragEnd   = ()       => {
    console.log("🔴 DRAG END")
    setDraggedId(null)
    setDragOverStage(null)
  }

  const handleDrop      = (stageId)=> {
    console.log("📥 DROP: Dropped Lead", draggedId, "onto Stage", stageId)
    if (draggedId) moveLead(draggedId, stageId);
    setDraggedId(null)
    setDragOverStage(null)
  }

  const exportCSV = () => {
    const headers = ['Name','Company','Email','Phone','Stage','Priority','Deal Value','Notes']
    const rows    = leads.map(l => [l.name, l.company, l.email, l.phone, l.stage, l.priority, l.dealValue, l.notes])
    const csv     = [headers, ...rows].map(r => r.join(',')).join('\n')
    const blob    = new Blob([csv], { type: 'text/csv' })
    const url     = URL.createObjectURL(blob)
    const a       = document.createElement('a')
    a.href = url; a.download = 'leads.csv'; a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-left">
          <h1>🎯 Mini CRM</h1>
          <span className="lead-count">{leads.length} leads</span>
        </div>
        <div className="header-right">
          <input className="search-input" placeholder="🔍 Search leads..."
            value={search} onChange={e => setSearch(e.target.value)} />
          <button className="btn-export" onClick={exportCSV}>📤 Export CSV</button>
          <button className="btn-primary" onClick={() => openModal('cold')}>+ Add Lead</button>
        </div>
      </header>

      <StatsBar leads={leads} />

      <div className="board">
        {STAGES.map(stage => (
          <Column
            key={stage.id}
            stage={stage}
            leads={filteredLeads.filter(l => l.stage === stage.id)}
            onMove={moveLead}
            onDelete={deleteLead}
            onAdd={() => openModal(stage.id)}
            allStages={STAGES}
            isDragOver={dragOverStage === stage.id}
            onDragEnter={e => {
              e.preventDefault();
              console.log("➡️ DRAG ENTER: Column =", stage.id)
              setDragOverStage(stage.id)
            }}
            onDragOver={e => {
              e.preventDefault();
            }}
            onDrop={() => handleDrop(stage.id)}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            draggedId={draggedId}
          />
        ))}
      </div>

      {isModalOpen && (
        <AddLeadModal
          onAdd={addLead}
          onClose={() => setIsModalOpen(false)}
          stageName={STAGES.find(s => s.id === activeStage)?.label}
        />
      )}
    </div>
  )
}

export default App