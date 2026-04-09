import { useApp } from '../context/AppContext.jsx'
import AppHeader from '../components/app/AppHeader.jsx'
import AppSidebar from '../components/app/AppSidebar.jsx'
import WeeklyCalendar from '../components/app/WeeklyCalendar.jsx'
import EventModal from '../components/app/EventModal.jsx'

export default function Planner() {
  const { modalOpen } = useApp()

  return (
    <div className="app-layout">
      <AppHeader />
      <div className="app-body">
        <AppSidebar />
        <WeeklyCalendar />
      </div>
      {modalOpen && <EventModal />}
    </div>
  )
}
