import { useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext.jsx'
import { formatWeekRange } from '../../utils/dateUtils.js'
import PawIcon from '../icons/PawIcon.jsx'

const ArrowLeft = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
    <path d="M19 12H5M11 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)
const ArrowRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)
const PlusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
)

export default function AppHeader() {
  const navigate = useNavigate()
  const { weekStart, navigateWeek, goToToday, openAddModal, isPremium, activatePremium, events, freeLimit } = useApp()

  const atLimit = !isPremium && events.length >= freeLimit

  return (
    <header className="app-header">
      <div className="app-header-left">
        <button
          className="app-logo"
          onClick={() => navigate('/')}
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          <div className="app-logo-icon">
            <PawIcon size={16} color="white" />
          </div>
          PawPlanner
        </button>

        <div className="week-nav">
          <button className="week-nav-btn" onClick={() => navigateWeek(-1)} title="Previous week">
            <ArrowLeft />
          </button>
          <span className="week-label">{formatWeekRange(weekStart)}</span>
          <button className="week-nav-btn" onClick={() => navigateWeek(1)} title="Next week">
            <ArrowRight />
          </button>
        </div>

        <button className="today-btn" onClick={goToToday}>Today</button>
      </div>

      <div className="app-header-right">
        {!isPremium && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 12, color: 'var(--text-3)' }}>
              {events.length}/{freeLimit} events
            </span>
            <div style={{
              width: 80, height: 4, background: 'var(--bg-2)', borderRadius: 99, overflow: 'hidden',
            }}>
              <div style={{
                height: '100%', borderRadius: 99,
                width: `${Math.min(100, (events.length / freeLimit) * 100)}%`,
                background: atLimit ? '#DC2626' : 'var(--green)',
                transition: 'width 0.3s ease',
              }} />
            </div>
          </div>
        )}

        {!isPremium && (
          <button
            className="btn btn-sm"
            style={{
              background: 'linear-gradient(135deg, #F59E0B, #F97316)',
              color: 'white',
              border: 'none',
            }}
            onClick={activatePremium}
          >
            ✨ Upgrade
          </button>
        )}

        {isPremium && (
          <span className="badge badge-premium">✨ Premium</span>
        )}

        <button
          className="btn btn-primary btn-sm"
          onClick={() => openAddModal()}
          disabled={atLimit}
          title={atLimit ? 'Upgrade to add more events' : 'Add event'}
        >
          <PlusIcon /> Add Event
        </button>
      </div>
    </header>
  )
}
