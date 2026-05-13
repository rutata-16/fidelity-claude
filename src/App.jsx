import { Navigate, Route, Routes } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import DesignCritiquePage from './pages/DesignCritiquePage'
import PlaceholderPage from './pages/PlaceholderPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/design-critique" element={<DesignCritiquePage />} />
      <Route path="/wcag-compatibility" element={<PlaceholderPage title="WCAG Compatibility" />} />
      <Route path="/rate-my-design" element={<PlaceholderPage title="Rate my design" />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
