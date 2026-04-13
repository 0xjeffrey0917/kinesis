import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { LanguageProvider } from './hooks/useLanguage'
import AppLayout from './components/layout/AppLayout'
import Dashboard from './pages/Dashboard'
import SessionDetail from './pages/SessionDetail'
import Progress from './pages/Progress'
import TrainingPlan from './pages/TrainingPlan'
import CoachChat from './pages/CoachChat'

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/session" element={<SessionDetail />} />
            <Route path="/session/:sessionId" element={<SessionDetail />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/plan" element={<TrainingPlan />} />
            <Route path="/coach" element={<CoachChat />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </LanguageProvider>
  )
}
