import { useState, useEffect } from 'react'
import { useApp } from '../../context/AppContext.jsx'
import { todayString, formatFullDate, parseDate } from '../../utils/dateUtils.js'

// ── Icons ──────────────────────────────────────────────────────

const CloseIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
)
const TrashIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
    <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

// ── Category & Priority Data ────────────────────────────────────

const CATEGORIES = [
  { key: 'walk',     label: 'Walk',     icon: '🐕' },
  { key: 'vet',      label: 'Vet',      icon: '🏥' },
  { key: 'feeding',  label: 'Feeding',  icon: '🍽️' },
  { key: 'training', label: 'Training', icon: '🎓' },
]

const PRIORITIES = [
  { key: 'low',    label: 'Low' },
  { key: 'medium', label: 'Medium' },
  { key: 'high',   label: 'High' },
]

// ── Default event state ────────────────────────────────────────

function defaultEvent(date) {
  return {
    title: '',
    date: date || todayString(),
    startTime: '08:00',
    endTime: '09:00',
    category: 'walk',
    location: '',
    notes: '',
    priority: 'medium',
  }
}

// ── Modal ──────────────────────────────────────────────────────

export default function EventModal() {
  const { editingEvent, selectedDate, closeModal, addEvent, updateEvent, deleteEvent, isPremium, events, freeLimit } = useApp()

  const isEditing = Boolean(editingEvent)
  const [form, setForm] = useState(() =>
    isEditing ? { ...editingEvent } : defaultEvent(selectedDate)
  )
  const [errors, setErrors] = useState({})
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const atLimit = !isPremium && !isEditing && events.length >= freeLimit

  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') closeModal()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [closeModal])

  function set(field, value) {
    setForm(f => ({ ...f, [field]: value }))
    if (errors[field]) setErrors(e => ({ ...e, [field]: null }))
  }

  function validate() {
    const errs = {}
    if (!form.title.trim()) errs.title = 'Title is required'
    if (!form.date) errs.date = 'Date is required'
    if (!form.startTime) errs.startTime = 'Start time required'
    if (!form.endTime) errs.endTime = 'End time required'
    if (form.startTime >= form.endTime) errs.endTime = 'End must be after start'
    return errs
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }

    if (isEditing) {
      updateEvent(form)
    } else {
      const ok = addEvent(form)
      if (!ok) return
    }
    closeModal()
  }

  function handleDelete() {
    if (!showDeleteConfirm) { setShowDeleteConfirm(true); return }
    deleteEvent(editingEvent.id)
    closeModal()
  }

  const dateLabel = form.date ? formatFullDate(parseDate(form.date)) : ''

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && closeModal()}>
      <div className="modal-box">
        {/* Header */}
        <div className="modal-header">
          <div>
            <div className="modal-title">
              {isEditing ? 'Edit Event' : 'New Event'}
            </div>
            {dateLabel && (
              <div style={{ fontSize: 13, color: 'var(--text-3)', marginTop: 2 }}>
                📅 {dateLabel}
              </div>
            )}
          </div>
          <button className="btn btn-ghost btn-icon" onClick={closeModal}>
            <CloseIcon />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit}>
          <div className="modal-body">

            {/* Limit warning */}
            {atLimit && (
              <div style={{
                background: '#FEF3C7', border: '1px solid #FDE68A',
                borderRadius: 'var(--radius-md)', padding: '12px 14px',
                fontSize: 13, color: '#92400E'
              }}>
                ⚠️ You've reached the 20-event free limit. Upgrade to Premium to add more events.
              </div>
            )}

            {/* Title */}
            <div className="form-group">
              <label className="form-label">Event title *</label>
              <input
                className={`form-input ${errors.title ? 'error' : ''}`}
                type="text"
                placeholder="e.g. Morning Walk — Bruno"
                value={form.title}
                onChange={e => set('title', e.target.value)}
                autoFocus
                style={errors.title ? { borderColor: '#DC2626' } : {}}
              />
              {errors.title && <span style={{ fontSize: 12, color: '#DC2626' }}>{errors.title}</span>}
            </div>

            {/* Category */}
            <div className="form-group">
              <label className="form-label">Category</label>
              <div className="category-selector">
                {CATEGORIES.map(c => (
                  <button
                    key={c.key}
                    type="button"
                    className={`category-option ${form.category === c.key ? `selected cat-${c.key}` : ''}`}
                    onClick={() => set('category', c.key)}
                  >
                    <span className="category-option-icon">{c.icon}</span>
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Date */}
            <div className="form-group">
              <label className="form-label">Date *</label>
              <input
                className="form-input"
                type="date"
                value={form.date}
                onChange={e => set('date', e.target.value)}
                style={errors.date ? { borderColor: '#DC2626' } : {}}
              />
              {errors.date && <span style={{ fontSize: 12, color: '#DC2626' }}>{errors.date}</span>}
            </div>

            {/* Times */}
            <div className="time-row">
              <div className="form-group">
                <label className="form-label">Start time *</label>
                <input
                  className="form-input"
                  type="time"
                  value={form.startTime}
                  onChange={e => set('startTime', e.target.value)}
                  style={errors.startTime ? { borderColor: '#DC2626' } : {}}
                />
                {errors.startTime && <span style={{ fontSize: 12, color: '#DC2626' }}>{errors.startTime}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">End time *</label>
                <input
                  className="form-input"
                  type="time"
                  value={form.endTime}
                  onChange={e => set('endTime', e.target.value)}
                  style={errors.endTime ? { borderColor: '#DC2626' } : {}}
                />
                {errors.endTime && <span style={{ fontSize: 12, color: '#DC2626' }}>{errors.endTime}</span>}
              </div>
            </div>

            {/* Location */}
            <div className="form-group">
              <label className="form-label">Location <span style={{ color: 'var(--text-3)', fontWeight: 400 }}>(optional)</span></label>
              <input
                className="form-input"
                type="text"
                placeholder="e.g. Riverside Park"
                value={form.location}
                onChange={e => set('location', e.target.value)}
              />
            </div>

            {/* Priority */}
            <div className="form-group">
              <label className="form-label">Priority</label>
              <div className="priority-selector">
                {PRIORITIES.map(p => (
                  <button
                    key={p.key}
                    type="button"
                    className={`priority-option ${form.priority === p.key ? `selected ${p.key}` : ''}`}
                    onClick={() => set('priority', p.key)}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div className="form-group">
              <label className="form-label">Notes <span style={{ color: 'var(--text-3)', fontWeight: 400 }}>(optional)</span></label>
              <textarea
                className="form-input form-textarea"
                placeholder="Any special instructions, reminders, or notes..."
                value={form.notes}
                onChange={e => set('notes', e.target.value)}
              />
            </div>
          </div>

          {/* Footer */}
          <div className="modal-footer">
            {isEditing && (
              <button
                type="button"
                className={`btn btn-sm ${showDeleteConfirm ? 'btn-danger' : 'btn-ghost'}`}
                onClick={handleDelete}
                style={{ marginRight: 'auto' }}
              >
                <TrashIcon />
                {showDeleteConfirm ? 'Confirm delete' : 'Delete'}
              </button>
            )}
            {showDeleteConfirm && (
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowDeleteConfirm(false)}>
                Cancel
              </button>
            )}
            {!showDeleteConfirm && (
              <>
                <button type="button" className="btn btn-secondary btn-sm" onClick={closeModal}>
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary btn-sm"
                  disabled={atLimit}
                >
                  {isEditing ? 'Save changes' : 'Add event'}
                </button>
              </>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
