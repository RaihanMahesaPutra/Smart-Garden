import { useState } from 'react'
import MainLayout from './layouts/MainLayout'
import DashboardPage from './pages/DashboardPage'
import MonitoringPage from './pages/MonitoringPage'
import SensorHistoryPage from './pages/SensorHistoryPage'
import SettingsPage from './pages/SettingsPage'
import WateringHistoryPage from './pages/WateringHistoryPage'
import { NAV_ITEMS } from './utils/navigation'

const PAGE_COMPONENTS = {
  dashboard: DashboardPage,
  monitoring: MonitoringPage,
  'sensor-history': SensorHistoryPage,
  'watering-history': WateringHistoryPage,
  settings: SettingsPage,
}

function App() {
  const [activePageId, setActivePageId] = useState('dashboard')

  const activePage =
    NAV_ITEMS.find((item) => item.id === activePageId) ?? NAV_ITEMS[0]
  const ActivePageComponent = PAGE_COMPONENTS[activePage.id] ?? DashboardPage

  return (
    <MainLayout
      navItems={NAV_ITEMS}
      activePage={activePage}
      onSelectPage={setActivePageId}
    >
      <ActivePageComponent />
    </MainLayout>
  )
}

export default App
