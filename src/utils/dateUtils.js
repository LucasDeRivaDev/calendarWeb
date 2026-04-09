// ── Date Utilities ─────────────────────────────────────────────

export const DAYS_SHORT = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
export const DAYS_FULL = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
export const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']
export const MONTHS_SHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

// Returns the Monday of the week containing the given date
export function getWeekStart(date = new Date()) {
  const d = new Date(date)
  const day = d.getDay() // 0=Sun, 1=Mon...
  const diff = (day === 0 ? -6 : 1 - day)
  d.setDate(d.getDate() + diff)
  d.setHours(0, 0, 0, 0)
  return d
}

// Returns array of 7 Date objects starting from Monday
export function getWeekDates(weekStart) {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(weekStart)
    d.setDate(weekStart.getDate() + i)
    return d
  })
}

// "Apr 7 – Apr 13, 2025"
export function formatWeekRange(weekStart) {
  const end = new Date(weekStart)
  end.setDate(weekStart.getDate() + 6)
  const startStr = `${MONTHS_SHORT[weekStart.getMonth()]} ${weekStart.getDate()}`
  const endStr = `${MONTHS_SHORT[end.getMonth()]} ${end.getDate()}`
  const year = end.getFullYear()
  if (weekStart.getMonth() === end.getMonth()) {
    return `${MONTHS_SHORT[weekStart.getMonth()]} ${weekStart.getDate()} – ${end.getDate()}, ${year}`
  }
  return `${startStr} – ${endStr}, ${year}`
}

// "2025-04-07" → Date object (local time)
export function parseDate(str) {
  const [y, m, d] = str.split('-').map(Number)
  return new Date(y, m - 1, d)
}

// Date → "2025-04-07"
export function toDateString(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

// Today as "2025-04-07"
export function todayString() {
  return toDateString(new Date())
}

// "08:30" → { hours: 8, minutes: 30 }
export function parseTime(str) {
  const [hours, minutes] = str.split(':').map(Number)
  return { hours, minutes }
}

// "08:30" → total minutes from midnight
export function timeToMinutes(str) {
  const { hours, minutes } = parseTime(str)
  return hours * 60 + minutes
}

// Minutes from midnight → "8:30 AM"
export function minutesToDisplay(mins) {
  const h = Math.floor(mins / 60)
  const m = mins % 60
  const ampm = h < 12 ? 'AM' : 'PM'
  const displayH = h % 12 || 12
  return `${displayH}:${String(m).padStart(2, '0')} ${ampm}`
}

// "08:30" → "8:30 AM"
export function formatTime(str) {
  return minutesToDisplay(timeToMinutes(str))
}

// Duration in minutes between two "HH:MM" strings
export function eventDuration(start, end) {
  return timeToMinutes(end) - timeToMinutes(start)
}

// Calendar grid: start hour (e.g. 7), each hour is slotHeight px
// Returns top (px) and height (px) for an event
export function eventPosition(startTime, endTime, startHour = 7, slotHeight = 60) {
  const startMins = timeToMinutes(startTime)
  const endMins = timeToMinutes(endTime)
  const top = (startMins - startHour * 60) * (slotHeight / 60)
  const height = (endMins - startMins) * (slotHeight / 60)
  return { top, height: Math.max(height, 22) }
}

// Generate a unique ID
export function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

// Check if two date strings are the same
export function isSameDate(a, b) { return a === b }

// "Monday, April 7"
export function formatFullDate(date) {
  const day = date.getDay()
  const dayIndex = day === 0 ? 6 : day - 1 // convert to Mon=0
  return `${DAYS_FULL[dayIndex]}, ${MONTHS[date.getMonth()]} ${date.getDate()}`
}
