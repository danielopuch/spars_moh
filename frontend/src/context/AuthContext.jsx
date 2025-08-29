import React, { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // Configure axios defaults
  useEffect(() => {
    // Set base URL for API calls
    axios.defaults.baseURL = 'http://localhost:3002'

    const token = localStorage.getItem('token')
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
      // Verify token validity
      verifyToken(token)
    } else {
      setLoading(false)
    }
  }, [])

  const verifyToken = async (token) => {
    try {
      const response = await axios.get('/api/auth/verify')
      setUser(response.data.user)
      setIsAuthenticated(true)
    } catch (error) {
      console.error('Token verification failed:', error)
      logout()
    } finally {
      setLoading(false)
    }
  }

  const login = async (username, password) => {
    try {
      // Try backend authentication first
      const response = await axios.post('/api/auth/login', {
        username,
        password
      })

      const { token, user } = response.data

      // Store token in localStorage
      localStorage.setItem('token', token)

      // Set default Authorization header
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`

      // Update state
      setUser(user)
      setIsAuthenticated(true)

      return { success: true }
    } catch (error) {
      console.error('Login failed:', error)
      return {
        success: false,
        error: error.response?.data?.error || 'Invalid username or password. Please try again.'
      }
    }
  }

  const logout = () => {
    // Clear token from localStorage
    localStorage.removeItem('token')
    
    // Remove Authorization header
    delete axios.defaults.headers.common['Authorization']
    
    // Clear state
    setUser(null)
    setIsAuthenticated(false)
  }

  const value = {
    user,
    login,
    logout,
    loading,
    isAuthenticated
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
