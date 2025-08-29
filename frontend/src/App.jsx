import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { useAuth } from './context/AuthContext'
import LoginPage from './pages/LoginPage'
import Dashboard from './pages/Dashboard'
import SupervisionForm from './pages/SupervisionForm'
import SPARSGuidelines from './pages/SPARSGuidelines'
import SupportPage from './pages/SupportPage'
import UserManagement from './pages/UserManagement'
import Layout from './components/Layout'

// Protected Route component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? children : <Navigate to="/login" replace />
}

// Public Route component (redirect to dashboard if already logged in)
const PublicRoute = ({ children }) => {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : children
}

function AppRoutes() {
  return (
    <Routes>
      <Route 
        path="/login" 
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        } 
      />
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/users" 
        element={
          <ProtectedRoute>
            <Layout>
              <UserManagement />
            </Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/supervision" 
        element={
          <ProtectedRoute>
            <Layout>
              <SupervisionForm />
            </Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/guidelines" 
        element={
          <ProtectedRoute>
            <Layout>
              <SPARSGuidelines />
            </Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/support" 
        element={<SupportPage />} 
      />
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  )
}

export default App
