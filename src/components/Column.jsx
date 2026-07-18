import LeadCard from './LeadCard'
import './Column.css'

function Column({ stage, leads, onMove, onDelete, onAdd, allStages,
  isDragOver, onDragEnter, onDragOver, onDrop, onDragStart, onDragEnd, draggedId }) {

  return (
    <div
      className={`column ${isDragOver ? 'drag-over' : ''}`}
      onDragEnter={onDragEnter}
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      <div className="column-header" style={{ borderTopColor: stage.color }}>
        <div className="column-title">
          <span className="stage-label">{stage.label}</span>
          <span className="stage-count"
            style={{ background: stage.color + '30', color: stage.color }}>
            {leads.length}
          </span>
        </div>
        <button className="add-btn" onClick={onAdd}>+</button>
      </div>

      <div className="column-body">
        {leads.length === 0 ? (
          <div className={`empty-state ${isDragOver ? 'drop-active' : ''}`}>
            <span className="empty-icon">{isDragOver ? '📥' : '+'}</span>
            <p>{isDragOver ? 'Drop here!' : 'No leads yet'}</p>
            <span>{isDragOver ? 'Release to move' : 'Click + or drag a card'}</span>
          </div>
        ) : (
          leads.map(lead => (
            <LeadCard
              key={lead.id}
              lead={lead}
              onMove={onMove}
              onDelete={onDelete}
              stages={allStages}
              currentStage={stage.id}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
              isDragging={draggedId === lead.id}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default Column