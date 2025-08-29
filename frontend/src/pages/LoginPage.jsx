import React, { useState } from 'react'
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  CircularProgress,
  Chip,
  Link
} from '@mui/material'
import { LoginOutlined, HelpOutline } from '@mui/icons-material'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const LoginPage = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const result = await login(username, password)
    
    if (!result.success) {
      setError(result.error)
    }
    
    setLoading(false)
  }

  return (
    <Container component="main" maxWidth="xs">
      <Box
        sx={{
          marginTop: 4,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          minHeight: '100vh',
          justifyContent: 'center',
        }}
      >
        <Paper
          elevation={4}
          className="login-container"
          sx={{
            padding: 3,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100%',
            maxWidth: 400,
            borderRadius: 2,
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
          }}
        >
          {/* MOH Logo and Branding */}
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
            <img 
              src="/moh_logo.png" 
              alt="Uganda Ministry of Health" 
              style={{ 
                height: '60px', 
                width: 'auto', 
                marginBottom: '8px',
                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
              }} 
            />
            <Typography 
              component="h1" 
              variant="h5" 
              color="primary.main" 
              fontWeight="bold"
              sx={{ mb: 1, fontSize: '1.2rem', textAlign: 'center', lineHeight: 1.2 }}
            >
              MOH SPARS
            </Typography>
            <Typography 
              variant="body2" 
              color="text.secondary" 
              sx={{ 
                fontSize: '0.75rem', 
                textAlign: 'center', 
                lineHeight: 1.3,
                maxWidth: '280px',
                px: 1
              }}
            >
              Supervision Performance Assessment & Recognition Strategy
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ width: '100%', mb: 2 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="username"
              label="Username"
              name="username"
              autoComplete="username"
              autoFocus
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={loading}
              size="medium"
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type="password"
              id="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              size="medium"
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 2, mb: 2, py: 1.2 }}
              disabled={loading}
              startIcon={loading ? <CircularProgress size={20} /> : <LoginOutlined />}
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </Button>
          </Box>

          {/* System Version */}
          <Box sx={{ mt: 2, textAlign: 'center', width: '100%' }}>
            <Chip 
              label="Version 3.0.0 | 2021" 
              size="small" 
              variant="outlined" 
              color="primary"
              sx={{ mb: 1 }}
            />
          </Box>

          {/* Support Link */}
          <Box sx={{ textAlign: 'center', width: '100%' }}>
            <Link
              component="button"
              variant="body2"
              onClick={() => navigate('/support')}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'primary.main',
                textDecoration: 'none',
                '&:hover': {
                  textDecoration: 'underline'
                }
              }}
            >
              <HelpOutline sx={{ mr: 0.5, fontSize: 16 }} />
              Need Help? Account Support & Contact Information
            </Link>
          </Box>

          {/* Footer */}
          <Box sx={{ mt: 1, textAlign: 'center', width: '100%' }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Authorized personnel only
            </Typography>
            <Typography variant="caption" color="text.secondary">
              © 2025 Uganda Ministry of Health
            </Typography>
          </Box>
        </Paper>
      </Box>
    </Container>
  )
}

export default LoginPage
