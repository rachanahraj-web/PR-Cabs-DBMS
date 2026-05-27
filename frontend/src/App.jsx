import { Routes, Route, Navigate } from 'react-router-dom'
import Landing   from './pages/Landing'
import Book      from './pages/Book'
import Login     from './pages/Login'
import Dashboard from './pages/Dashboard'
import Analytics from './pages/Analytics'
import MainLayout      from './components/layout/MainLayout'
import DashboardLayout from './components/layout/DashboardLayout'
import AIAssistant from './components/AIAssistant'

function Protected({ children }) {
  return localStorage.getItem('pr_cabs_token')
    ? children
    : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/"                    element={<MainLayout><Landing /></MainLayout>} />
        <Route path="/book"                element={<MainLayout><Book /></MainLayout>} />
        <Route path="/login"               element={<Login />} />
        <Route path="/dashboard"           element={<Protected><DashboardLayout><Dashboard /></DashboardLayout></Protected>} />
        <Route path="/dashboard/analytics" element={<Protected><DashboardLayout><Analytics /></DashboardLayout></Protected>} />
        <Route path="*" element={
          <MainLayout>
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
              <p className="text-6xl font-black text-white/10">404</p>
              <p className="text-gray-400">Page not found</p>
            </div>
          </MainLayout>
        } />
      </Routes>
      <AIAssistant />
    </>
  )
}
