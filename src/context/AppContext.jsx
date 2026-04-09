import { createContext, useContext, useReducer, useEffect, useState } from 'react'
import { DEMO_DATA } from '../data/demoData.js'
import { getWeekStart, generateId } from '../utils/dateUtils.js'

// ── Storage helpers ────────────────────────────────────────────

const STORAGE_KEY = 'pawplanner_events'
const PREMIUM_KEY = 'pawplanner_premium'

function loadEvents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch (_) {}
  return DEMO_DATA
}

function saveEvents(events) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events))
  } catch (_) {}
}

// ── Reducer ────────────────────────────────────────────────────

function eventsReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return [...state, { ...action.event, id: generateId() }]
    case 'UPDATE':
      return state.map(e => e.id === action.event.id ? action.event : e)
    case 'DELETE':
      return state.filter(e => e.id !== action.id)
    case 'RESET':
      return DEMO_DATA
    default:
      return state
  }
}

// ── Context ────────────────────────────────────────────────────

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [events, dispatch] = useReducer(eventsReducer, [], loadEvents)
  const [weekStart, setWeekStart] = useState(() => getWeekStart(new Date()))
  const [isPremium, setIsPremium] = useState(() => {
    try { return localStorage.getItem(PREMIUM_KEY) === 'true' } catch { return false }
  })
  const [selectedDate, setSelectedDate] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingEvent, setEditingEvent] = useState(null)

  // Persist events
  useEffect(() => { saveEvents(events) }, [events])
  // Persist premium
  useEffect(() => {
    try { localStorage.setItem(PREMIUM_KEY, isPremium) } catch (_) {}
  }, [isPremium])

  const FREE_LIMIT = 20

  function addEvent(event) {
    if (!isPremium && events.length >= FREE_LIMIT) return false
    dispatch({ type: 'ADD', event })
    return true
  }

  function updateEvent(event) {
    dispatch({ type: 'UPDATE', event })
  }

  function deleteEvent(id) {
    dispatch({ type: 'DELETE', id })
  }

  function navigateWeek(delta) {
    setWeekStart(prev => {
      const next = new Date(prev)
      next.setDate(prev.getDate() + delta * 7)
      return next
    })
  }

  function goToToday() {
    setWeekStart(getWeekStart(new Date()))
  }

  function openAddModal(date = null) {
    setEditingEvent(null)
    setSelectedDate(date)
    setModalOpen(true)
  }

  function openEditModal(event) {
    setEditingEvent(event)
    setSelectedDate(event.date)
    setModalOpen(true)
  }

  function closeModal() {
    setModalOpen(false)
    setEditingEvent(null)
    setSelectedDate(null)
  }

  function activatePremium() {
    setIsPremium(true)
  }

  const eventsThisWeek = events.filter(e => {
    const d = new Date(e.date + 'T00:00:00')
    const end = new Date(weekStart)
    end.setDate(weekStart.getDate() + 6)
    return d >= weekStart && d <= end
  })

  const value = {
    events,
    eventsThisWeek,
    weekStart,
    isPremium,
    freeLimit: FREE_LIMIT,
    selectedDate,
    modalOpen,
    editingEvent,
    addEvent,
    updateEvent,
    deleteEvent,
    navigateWeek,
    goToToday,
    openAddModal,
    openEditModal,
    closeModal,
    activatePremium,
    resetDemo: () => dispatch({ type: 'RESET' }),
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
