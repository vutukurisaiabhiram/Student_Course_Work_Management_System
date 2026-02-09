import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { CourseProvider } from './context/CourseContext'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import CourseRegistration from './pages/CourseRegistration'
import Timetable from './pages/Timetable'
import Grades from './pages/Grades'
import Attendance from './pages/Attendance'
import Layout from './components/Layout'

function ProtectedRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}

function App() {
  return (
    <AuthProvider>
      <CourseProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="courses" element={<CourseRegistration />} />
              <Route path="timetable" element={<Timetable />} />
              <Route path="grades" element={<Grades />} />
              <Route path="attendance" element={<Attendance />} />
            </Route>
          </Routes>
        </Router>
      </CourseProvider>
    </AuthProvider>
  )
}

export default App
