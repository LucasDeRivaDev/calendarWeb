import { useRef, useEffect, useState } from 'react'
import { useApp } from '../../context/AppContext.jsx'
import {
  getWeekDates, toDateString, todayString, DAYS_SHORT,
  eventPosition, timeToMinutes,
} from '../../utils/dateUtils.js'

// ── Config ─────────────────────────────────────────────────────

const START_HOUR = 7
const END_HOUR = 21
const SLOT_HEIGHT = 60 // px per hour
const HOURS = Array.from({ length: END_HOUR - START_HOUR }, (_, i) => START_HOUR + i)

// ── Category styles ────────────────────────────────────────────

const CAT_STYLES = {
  walk:     { bg: 'var(--cat-walk-bg)',     color: 'var(--cat-walk)',     border: 'var(--cat-walk)' },
  vet:      { bg: 'var(--cat-vet-bg)',      color: 'var(--cat-vet)',      border: 'var(--cat-vet)' },
  feeding:  { bg: 'var(--cat-feeding-bg)',  color: 'var(--cat-feeding)',  border: 'var(--cat-feeding)' },
  training: { bg: 'var(--cat-training-bg)', color: 'var(--cat-training)', border: 'var(--cat-training)' },
}
const CAT_EMOJI = { walk: '🐕', vet: '🏥', feeding: '🍽️', training: '🎓' }

function formatHour(h) {
  if (h === 0 || h === 24) return '12 AM'
  if (h === 12) return '12 PM'
  return h < 12 ? `${h} AM` : `${h - 12} PM`
}

// ── Event Block ────────────────────────────────────────────────

function EventBlock({ event, onClick }) {
  const style = CAT_STYLES[event.category] || CAT_STYLES.walk
  const { top, height } = eventPosition(event.startTime, event.endTime, START_HOUR, SLOT_HEIGHT)
  const isShort = height < 36
  const emoji = CAT_EMOJI[event.category] || '📌'

  function handleClick(e) {
    e.stopPropagation()
    onClick(event)
  }

  return (
    <div
      className={`event-block cat-${event.category}`}
      style={{
        top,
        height,
        background: style.bg,
        color: style.color,
        borderLeftColor: style.border,
      }}
      onClick={handleClick}
      title={`${event.title} — ${event.startTime} to ${event.endTime}`}
    >
      {isShort ? (
        <div className="event-block-title" style={{ fontSize: 11 }}>
          {emoji} {event.title}
        </div>
      ) : (
        <>
          <div className="event-block-title">{emoji} {event.title}</div>
          <div className="event-block-time">{event.startTime} – {event.endTime}</div>
          {height > 60 && event.location && (
            <div className="event-block-cat">📍 {event.location}</div>
          )}
        </>
      )}
    </div>
  )
}

// ── Day Column ────────────────────────────────────────────────

function DayColumn({ date, events, isToday }) {
  const { openAddModal, openEditModal } = useApp()
  const dateStr = toDateString(date)

  function handleColumnClick() {
    openAddModal(dateStr)
  }

  const noEvents = events.length === 0

  return (
    <div
      className={`day-column ${isToday ? 'today' : ''}`}
      onClick={handleColumnClick}
    >
      {HOURS.map(h => (
        <div key={h} className="hour-row" />
      ))}

      {/* Events overlay */}
      <div className="day-column-events">
        {events.map(ev => (
          <EventBlock key={ev.id} event={ev} onClick={openEditModal} />
        ))}
      </div>

      {/* Add hint */}
      <div className="day-add-hint">+ Add event</div>

      {/* Empty state */}
      {noEvents && (
        <div className="empty-day">
          <div className="empty-day-text">
            <div style={{ fontSize: 20 }}>🐾</div>
            Free day!
          </div>
        </div>
      )}
    </div>
  )
}

// ── Current Time Indicator ────────────────────────────────────

function CurrentTimeLine() {
  const [top, setTop] = useState(null)

  useEffect(() => {
    function update() {
      const now = new Date()
      const totalMins = now.getHours() * 60 + now.getMinutes()
      const startMins = START_HOUR * 60
      const endMins = END_HOUR * 60
      if (totalMins >= startMins && totalMins <= endMins) {
        setTop((totalMins - startMins) * (SLOT_HEIGHT / 60))
      } else {
        setTop(null)
      }
    }
    update()
    const id = setInterval(update, 60000)
    return () => clearInterval(id)
  }, [])

  if (top === null) return null

  return (
    <div className="current-time-line" style={{ top }}>
      <div className="current-time-dot" />
    </div>
  )
}

// ── Weekly Calendar ───────────────────────────────────────────

export default function WeeklyCalendar() {
  const { weekStart, eventsThisWeek } = useApp()
  const today = todayString()
  const weekDates = getWeekDates(weekStart)

  // Map events to each day
  const eventsByDay = {}
  weekDates.forEach(d => { eventsByDay[toDateString(d)] = [] })
  eventsThisWeek.forEach(ev => {
    if (eventsByDay[ev.date]) eventsByDay[ev.date].push(ev)
  })
  // Sort each day's events by start time
  Object.keys(eventsByDay).forEach(d => {
    eventsByDay[d].sort((a, b) => a.startTime.localeCompare(b.startTime))
  })

  return (
    <div className="calendar-container">
      <div className="calendar-inner">
        {/* Header row */}
        <div className="calendar-header-row">
          <div className="calendar-time-header" />
          {weekDates.map((date, i) => {
            const dateStr = toDateString(date)
            const isToday = dateStr === today
            return (
              <div key={dateStr} className={`calendar-day-header ${isToday ? 'today' : ''}`}>
                <div className="day-header-name">{DAYS_SHORT[i]}</div>
                <div className="day-header-date-circle">{date.getDate()}</div>
              </div>
            )
          })}
        </div>

        {/* Grid */}
        <div className="calendar-grid-area">
          {/* Time labels */}
          <div className="time-labels-col">
            {HOURS.map(h => (
              <div key={h} className="time-label-slot">
                {formatHour(h)}
              </div>
            ))}
          </div>

          {/* Day columns */}
          {weekDates.map((date, i) => {
            const dateStr = toDateString(date)
            const isToday = dateStr === today
            return (
              <div key={dateStr} style={{ position: 'relative' }}>
                <DayColumn
                  date={date}
                  events={eventsByDay[dateStr]}
                  isToday={isToday}
                />
                {isToday && <CurrentTimeLine />}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
