import React from 'react'
import {
  Container,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  Grid,
  Divider,
  Button,
  Chip,
  Alert
} from '@mui/material'
import {
  Support,
  Email,
  Phone,
  LocationOn,
  Language,
  ArrowBack
} from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'

const SupportPage = () => {
  const navigate = useNavigate()

  const supportOptions = [
    {
      title: "Account Support",
      icon: <Support color="primary" sx={{ fontSize: 40 }} />,
      description: "Need help with your account? Contact our support team for assistance with:",
      items: [
        "Password reset and recovery",
        "Account creation and activation",
        "Login issues and troubleshooting",
        "User role and permission changes",
        "Account deactivation requests"
      ]
    },
    {
      title: "Technical Support",
      icon: <Email color="secondary" sx={{ fontSize: 40 }} />,
      description: "For technical issues with the SPARS system:",
      items: [
        "System access problems",
        "Data entry and form issues",
        "Report generation problems",
        "Mobile device compatibility",
        "Browser compatibility issues"
      ]
    },
    {
      title: "Training & Guidance",
      icon: <Phone color="success" sx={{ fontSize: 40 }} />,
      description: "Need training or guidance on using SPARS?",
      items: [
        "Assessment methodology training",
        "System usage tutorials",
        "Best practices workshops",
        "Data collection guidelines",
        "Quality improvement support"
      ]
    }
  ]

  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 4, mb: 4 }}>
        {/* Header */}
        <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Button
              startIcon={<ArrowBack />}
              onClick={() => navigate('/login')}
              sx={{ mr: 2 }}
            >
              Back to Login
            </Button>
          </Box>

          <Typography variant="h4" sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
            <Support sx={{ mr: 2, fontSize: 40 }} />
            SPARS Support Center
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 2 }}>
            Get help with your SPARS account and technical support
          </Typography>

          <Alert severity="info" sx={{ mb: 2 }}>
            <Typography variant="body2">
              For urgent system issues or if you're unable to access the system, please contact our support team immediately.
            </Typography>
          </Alert>
        </Paper>

        {/* Support Options */}
        <Grid container spacing={3}>
          {supportOptions.map((option, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card elevation={2} sx={{ height: '100%' }}>
                <CardContent sx={{ textAlign: 'center', height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <Box sx={{ mb: 2 }}>
                    {option.icon}
                  </Box>
                  <Typography variant="h6" sx={{ mb: 2 }}>
                    {option.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2, flexGrow: 1 }}>
                    {option.description}
                  </Typography>
                  <Box sx={{ textAlign: 'left' }}>
                    {option.items.map((item, itemIndex) => (
                      <Typography key={itemIndex} variant="body2" sx={{ mb: 0.5, fontSize: '0.875rem' }}>
                        • {item}
                      </Typography>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Contact Information */}
        <Paper elevation={2} sx={{ p: 3, mt: 3 }}>
          <Typography variant="h5" sx={{ mb: 3, display: 'flex', alignItems: 'center' }}>
            <LocationOn sx={{ mr: 2 }} />
            Contact Information
          </Typography>

          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" color="primary" sx={{ mb: 2 }}>
                    Uganda Ministry of Health
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    <strong>Address:</strong>
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 2 }}>
                    P.O. Box 7272<br />
                    Plot 6 Lourdel Road<br />
                    Nakasero, Kampala, Uganda
                  </Typography>

                  <Typography variant="body2" sx={{ mb: 1 }}>
                    <strong>Website:</strong>
                  </Typography>
                  <Button
                    href="https://pip.health.go.ug/"
                    target="_blank"
                    rel="noopener noreferrer"
                    startIcon={<Language />}
                    sx={{ mb: 2, textTransform: 'none' }}
                  >
                    pip.health.go.ug
                  </Button>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" color="primary" sx={{ mb: 2 }}>
                    Support Contacts
                  </Typography>

                  <Typography variant="body2" sx={{ mb: 1 }}>
                    <strong>Email:</strong>
                  </Typography>
                  <Button
                    href="mailto:mis_helpdesk@health.go.ug"
                    startIcon={<Email />}
                    sx={{ mb: 2, textTransform: 'none' }}
                  >
                    mis_helpdesk@health.go.ug
                  </Button>

                  <Typography variant="body2" sx={{ mb: 1 }}>
                    <strong>Phone:</strong>
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    +256 414 320 714 (Main Line)
                  </Typography>
                  <Typography variant="body2">
                    +256 414 320 000 (Emergency)
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Paper>

        {/* Additional Resources */}
        <Paper elevation={2} sx={{ p: 3, mt: 3 }}>
          <Typography variant="h5" sx={{ mb: 3 }}>
            Additional Resources
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <Card variant="outlined">
                <CardContent sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    User Manual
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Complete guide for using the SPARS system
                  </Typography>
                  <Button variant="outlined" size="small">
                    Download PDF
                  </Button>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Card variant="outlined">
                <CardContent sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    Training Videos
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Video tutorials for system usage
                  </Typography>
                  <Button variant="outlined" size="small">
                    Watch Videos
                  </Button>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Card variant="outlined">
                <CardContent sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    FAQ
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Frequently asked questions
                  </Typography>
                  <Button variant="outlined" size="small">
                    View FAQ
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Paper>

        {/* Footer */}
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Chip
            label="SPARS Support Center - Version 3.0.0 | 2021"
            size="small"
            variant="outlined"
            color="primary"
          />
          <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
            © 2025 Uganda Ministry of Health - Directorate of Pharmaceutical Services
          </Typography>
        </Box>
      </Box>
    </Container>
  )
}

export default SupportPage
