import { useApp } from '../../context/AppContext.jsx'
import { getWeekDates, toDateString, todayString, formatTime, MONTHS_SHORT, DAYS_SHORT } from '../../utils/dateUtils.js'

const CATEGORIES = [
  { key: 'walk',     label: 'Walks',     color: 'var(--cat-walk)',     emoji: '🐕' },
  { key: 'vet',      label: 'Vet',       color: 'var(--cat-vet)',      emoji: '🏥' },
  { key: 'feeding',  label: 'Feeding',   color: 'var(--cat-feeding)',  emoji: '🍽️' },
  { key: 'training', label: 'Training',  color: 'var(--cat-training)', emoji: '🎓' },
]

function MiniCalendar() {
  const { weekStart } = useApp()
  const today = todayString()
  const weekDates = getWeekDates(weekStart)

  // Build full month view for current month
  const year = weekStart.getFullYear()
  const month = weekStart.getMonth()
  const firstDay = new Date(year, month, 1)
  const startDow = firstDay.getDay() // 0=Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  // Offset to make Mon=0
  const offset = startDow === 0 ? 6 : startDow - 1
  const cells = Array.from({ length: offset }, () => null)
    .concat(Array.from({ length: daysInMonth }, (_, i) => i + 1))

  const weekDateStrings = weekDates.map(toDateString)

  return (
    <div className="sidebar-section">
      <div className="sidebar-section-title">
        {MONTHS_SHORT[month]} {year}
      </div>
      <div className="mini-calendar-grid">
        {DAYS_SHORT.map(d => (
          <div key={d} className="mini-cal-dow">{d[0]}</div>
        ))}
        {cells.map((day, i) => {
          if (!day) return <div key={`e-${i}`} />
          const dateStr = `${year}-${String(month + 1).padStart(2,'0')}-${String(day).padStart(2,'0')}`
          const isToday = dateStr === today
          const inWeek = weekDateStrings.includes(dateStr)
          return (
            <div
              key={day}
              className={`mini-cal-day ${isToday ? 'today' : inWeek ? 'in-week' : ''}`}
            >
              {day}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function WeeklySummary() {
  const { eventsThisWeek } = useApp()
  const counts = {}
  CATEGORIES.forEach(c => { counts[c.key] = 0 })
  eventsThisWeek.forEach(e => { if (counts[e.category] !== undefined) counts[e.category]++ })
  const total = eventsThisWeek.length

  return (
    <div className="sidebar-section">
      <div className="sidebar-section-title">This Week — {total} event{total !== 1 ? 's' : ''}</div>
      <div className="summary-stats">
        {CATEGORIES.map(c => (
          <div key={c.key} className="summary-stat">
            <div className="summary-stat-left">
              <div className="summary-stat-dot" style={{ background: c.color }} />
              <span className="summary-stat-label">{c.emoji} {c.label}</span>
            </div>
            <span className="summary-stat-count">{counts[c.key]}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function UpcomingEvents() {
  const { events, openEditModal } = useApp()
  const today = todayString()

  const upcoming = events
    .filter(e => e.date >= today)
    .sort((a, b) => {
      if (a.date !== b.date) return a.date.localeCompare(b.date)
      return a.startTime.localeCompare(b.startTime)
    })
    .slice(0, 5)

  const catBorderColor = {
    walk: 'var(--cat-walk)',
    vet: 'var(--cat-vet)',
    feeding: 'var(--cat-feeding)',
    training: 'var(--cat-training)',
  }

  if (upcoming.length === 0) {
    return (
      <div className="sidebar-section">
        <div className="sidebar-section-title">Upcoming</div>
        <p style={{ fontSize: 13, color: 'var(--text-3)', textAlign: 'center', padding: '12px 0' }}>
          🐾 Nothing scheduled yet!<br/>
          <span style={{ fontSize: 11 }}>Click any day to add events.</span>
        </p>
      </div>
    )
  }

  return (
    <div className="sidebar-section">
      <div className="sidebar-section-title">Upcoming</div>
      <div className="upcoming-events">
        {upcoming.map(ev => {
          const d = new Date(ev.date + 'T00:00:00')
          const label = ev.date === today ? 'Today' :
            `${MONTHS_SHORT[d.getMonth()]} ${d.getDate()}`
          return (
            <div
              key={ev.id}
              className="upcoming-event"
              style={{ borderLeftColor: catBorderColor[ev.category] || 'var(--border)', cursor: 'pointer' }}
              onClick={() => openEditModal(ev)}
            >
              <div className="upcoming-event-title">{ev.title}</div>
              <div className="upcoming-event-time">{label} · {formatTime(ev.startTime)}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function PremiumUpsell() {
  const { isPremium, activatePremium } = useApp()
  if (isPremium) return null
  return (
    <div className="premium-upsell">
      <div style={{ fontSize: 28 }}>✨</div>
      <div className="premium-upsell-title">Unlock Premium</div>
      <div className="premium-upsell-desc">
        Recurring schedules, multi-dog support, reminders & cloud sync.
      </div>
      <button className="premium-upsell-btn" onClick={activatePremium}>
        Try 7 days free
      </button>
    </div>
  )
}

export default function AppSidebar() {
  return (
    <aside className="app-sidebar">
      <MiniCalendar />
      <WeeklySummary />
      <UpcomingEvents />
      <PremiumUpsell />
    </aside>
  )
}
