import React from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material'
import {
  TrendingUp,
  Warning,
  CheckCircle,
  People,
  LocalHospital,
  Assessment,
  Assignment,
  Add
} from '@mui/icons-material'

const Dashboard = () => {
  const navigate = useNavigate()

  // Mock data for dashboard
  const stats = [
    {
      title: 'SPARS Assessments',
      value: '24',
      change: '+3 this month',
      icon: <Assessment color="primary" />,
      color: 'primary.main'
    },
    {
      title: 'Health Facilities',
      value: '156',
      change: 'Under supervision',
      icon: <LocalHospital color="primary" />,
      color: 'primary.main'
    },
    {
      title: 'Quality Score Average',
      value: '78%',
      change: '+5% improvement',
      icon: <CheckCircle color="success" />,
      color: 'success.main'
    },
    {
      title: 'Active Supervisors',
      value: '18',
      change: 'Available for deployment',
      icon: <People color="info" />,
      color: 'info.main'
    }
  ]

  const recentAssessments = [
    { id: 1, facility: 'Mulago Hospital', district: 'Kampala', score: '85%', status: 'Completed', date: '2025-08-25' },
    { id: 2, facility: 'Gulu Regional Hospital', district: 'Gulu', score: '72%', status: 'In Progress', date: '2025-08-24' },
    { id: 3, facility: 'Mbarara Health Center IV', district: 'Mbarara', score: '91%', status: 'Completed', date: '2025-08-23' },
    { id: 4, facility: 'Jinja Health Center III', district: 'Jinja', score: '68%', status: 'Pending Review', date: '2025-08-22' }
  ]

  const getScoreColor = (score) => {
    const numericScore = parseInt(score.replace('%', ''))
    if (numericScore >= 80) {
      return 'success'
    }
    if (numericScore >= 60) {
      return 'warning'
    }
    return 'error'
  }

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold' }}>
        SPARS Dashboard
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 3 }}>
        Supervision Performance Assessment & Recognition Strategy - Medicines Management Supervision
      </Typography>
      
      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card elevation={2}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  {stat.icon}
                  <Typography variant="h6" sx={{ ml: 1, fontWeight: 'bold' }}>
                    {stat.value}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.primary" fontWeight="medium">
                  {stat.title}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {stat.change}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Quick Actions */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <Card elevation={2}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
                <TrendingUp sx={{ mr: 1 }} />
                Quick Actions
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Button
                    fullWidth
                    variant="contained"
                    color="primary"
                    startIcon={<Assignment />}
                    sx={{ py: 1.5, mb: 1 }}
                    onClick={() => navigate('/supervision')}
                  >
                    New SPARS Assessment
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    color="secondary"
                    sx={{ py: 1.5 }}
                  >
                    Generate Report
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    color="success"
                    sx={{ py: 1.5 }}
                  >
                    Contact Teams
                  </Button>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card elevation={2}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
                <Assessment sx={{ mr: 1 }} />
                System Status
              </Typography>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Data Synchronization
                </Typography>
                <Chip label="Online" color="success" size="small" sx={{ mt: 0.5 }} />
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Alert System
                </Typography>
                <Chip label="Operational" color="success" size="small" sx={{ mt: 0.5 }} />
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Communication Network
                </Typography>
                <Chip label="Active" color="success" size="small" sx={{ mt: 0.5 }} />
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Last Updated
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {new Date().toLocaleString()}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Recent Assessments Table */}
      <Paper elevation={2} sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 3, display: 'flex', alignItems: 'center' }}>
          <Assessment sx={{ mr: 1 }} />
          Recent SPARS Assessments
        </Typography>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Health Facility</TableCell>
                <TableCell>District</TableCell>
                <TableCell>Overall Score</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {recentAssessments.map((assessment) => (
                <TableRow key={assessment.id}>
                  <TableCell>{assessment.facility}</TableCell>
                  <TableCell>{assessment.district}</TableCell>
                  <TableCell>
                    <Chip 
                      label={assessment.score} 
                      color={getScoreColor(assessment.score)} 
                      size="small" 
                    />
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={assessment.status} 
                      color={assessment.status === 'Completed' ? 'success' : 
                             assessment.status === 'In Progress' ? 'warning' : 'info'} 
                      size="small" 
                    />
                  </TableCell>
                  <TableCell>{assessment.date}</TableCell>
                  <TableCell>
                    <Button size="small" color="primary">
                      View Report
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  )
}

export default Dashboard
