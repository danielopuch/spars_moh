import React, { useState, useEffect } from 'react'
import {
  Container,
  Typography,
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  IconButton,
  Alert,
  Snackbar,
  Autocomplete,
  Grid
} from '@mui/material'
import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material'
import { useAuth } from '../context/AuthContext'
import axios from 'axios'

const UserManagement = () => {
  const { user } = useAuth()
  const [users, setUsers] = useState([])
  const [facilities, setFacilities] = useState([])
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(false)
  const [editingUser, setEditingUser] = useState(null)
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })

  const [formData, setFormData] = useState({
    username: '',
    password: '',
    email: '',
    fullName: '',
    role: 'facility_user',
    healthFacilityName: '',
    facilityUID: ''
  })

  useEffect(() => {
    loadUsers()
    loadFacilities()
  }, [])

  const loadUsers = async () => {
    try {
      const response = await axios.get('/api/users')
      setUsers(response.data.users)
    } catch (error) {
      console.error('Failed to load users:', error)
      showSnackbar('Failed to load users', 'error')
    } finally {
      setLoading(false)
    }
  }

  const loadFacilities = async () => {
    try {
      const response = await axios.get('/api/users/facilities')
      setFacilities(response.data.facilities)
    } catch (error) {
      console.error('Failed to load facilities:', error)
    }
  }

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity })
  }

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false })
  }

  const handleOpenDialog = (user = null) => {
    if (user) {
      setEditingUser(user)
      setFormData({
        username: user.username,
        password: '', // Don't show existing password
        email: user.email,
        fullName: user.full_name || '',
        role: user.role,
        healthFacilityName: user.health_facility_name || '',
        facilityUID: user.facility_uid || ''
      })
    } else {
      setEditingUser(null)
      setFormData({
        username: '',
        password: '',
        email: '',
        fullName: '',
        role: 'facility_user',
        healthFacilityName: '',
        facilityUID: ''
      })
    }
    setOpen(true)
  }

  const handleCloseDialog = () => {
    setOpen(false)
    setEditingUser(null)
    setFormData({
      username: '',
      password: '',
      email: '',
      fullName: '',
      role: 'facility_user',
      healthFacilityName: '',
      facilityUID: ''
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      if (editingUser) {
        // Update user
        await axios.put(`/api/users/${editingUser.id}`, {
          email: formData.email,
          fullName: formData.fullName,
          role: formData.role,
          healthFacilityName: formData.healthFacilityName,
          facilityUID: formData.facilityUID
        })
        showSnackbar('User updated successfully')
      } else {
        // Create new user
        await axios.post('/api/users', formData)
        showSnackbar('User created successfully')
      }

      handleCloseDialog()
      loadUsers()
    } catch (error) {
      console.error('Failed to save user:', error)
      const errorMessage = error.response?.data?.error || 'Failed to save user'
      showSnackbar(errorMessage, 'error')
    }
  }

  const handleDeleteUser = async (userId, username) => {
    if (window.confirm(`Are you sure you want to deactivate ${username}?`)) {
      try {
        await axios.delete(`/api/users/${userId}`)
        showSnackbar('User deactivated successfully')
        loadUsers()
      } catch (error) {
        console.error('Failed to delete user:', error)
        showSnackbar('Failed to deactivate user', 'error')
      }
    }
  }

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return 'error'
      case 'manager': return 'warning'
      case 'facility_user': return 'primary'
      default: return 'default'
    }
  }

  const handleFacilityChange = (event, facility) => {
    if (facility) {
      setFormData({
        ...formData,
        facilityUID: facility.DHIS2FacilityUID,
        healthFacilityName: facility.HealthFacilityName
      })
    } else {
      setFormData({
        ...formData,
        facilityUID: '',
        healthFacilityName: ''
      })
    }
  }

  const getSelectedFacility = () => {
    return facilities.find(f => f.DHIS2FacilityUID === formData.facilityUID) || null
  }

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          User Management
        </Typography>
        <Typography>Loading users...</Typography>
      </Container>
    )
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1">
          User Management
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog()}
        >
          Add User
        </Button>
      </Box>

      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <TableContainer sx={{ maxHeight: 600 }}>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell>Username</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Full Name</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Facility</TableCell>
                <TableCell>District</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id} hover>
                  <TableCell>{user.username}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.full_name || '-'}</TableCell>
                  <TableCell>
                    <Chip
                      label={user.role}
                      color={getRoleColor(user.role)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>{user.health_facility_name || '-'}</TableCell>
                  <TableCell>{user.District || '-'}</TableCell>
                  <TableCell>
                    <Chip
                      label={user.is_active ? 'Active' : 'Inactive'}
                      color={user.is_active ? 'success' : 'error'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="center">
                    <IconButton
                      size="small"
                      onClick={() => handleOpenDialog(user)}
                      color="primary"
                    >
                      <EditIcon />
                    </IconButton>
                    {user.username !== 'admin' && (
                      <IconButton
                        size="small"
                        onClick={() => handleDeleteUser(user.id, user.username)}
                        color="error"
                      >
                        <DeleteIcon />
                      </IconButton>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Create/Edit User Dialog */}
      <Dialog open={open} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingUser ? 'Edit User' : 'Create New User'}
        </DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent>
            <TextField
              fullWidth
              label="Username"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              margin="normal"
              required
              disabled={!!editingUser}
            />
            {!editingUser && (
              <TextField
                fullWidth
                label="Password"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                margin="normal"
                required
              />
            )}
            <TextField
              fullWidth
              label="Email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Full Name"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              margin="normal"
            />
            <FormControl fullWidth margin="normal">
              <InputLabel>Role</InputLabel>
              <Select
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                label="Role"
              >
                <MenuItem value="facility_user">Facility User</MenuItem>
                <MenuItem value="manager">Manager</MenuItem>
                <MenuItem value="admin">Administrator</MenuItem>
              </Select>
            </FormControl>
            <Autocomplete
              fullWidth
              options={facilities}
              getOptionLabel={(option) => `${option.HealthFacilityName} (${option.District})`}
              value={getSelectedFacility()}
              onChange={handleFacilityChange}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Health Facility"
                  margin="normal"
                  placeholder="Search facilities..."
                />
              )}
              renderOption={(props, option) => (
                <li {...props} key={option.DHIS2FacilityUID}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
                    <Typography variant="body2" fontWeight="medium">
                      {option.HealthFacilityName}
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      {option.District}, {option.Region} • {option.LevelOfCare} • {option.Ownership}
                    </Typography>
                  </Box>
                </li>
              )}
              filterOptions={(options, { inputValue }) => {
                return options.filter((option) => {
                  const searchText = inputValue.toLowerCase()
                  return (
                    option.HealthFacilityName?.toLowerCase().includes(searchText) ||
                    option.District?.toLowerCase().includes(searchText) ||
                    option.Region?.toLowerCase().includes(searchText)
                  )
                })
              }}
              isOptionEqualToValue={(option, value) => option.DHIS2FacilityUID === value?.DHIS2FacilityUID}
              clearOnBlur={false}
              clearText="Clear selection"
              noOptionsText="No facilities found"
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>Cancel</Button>
            <Button type="submit" variant="contained">
              {editingUser ? 'Update' : 'Create'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  )
}

export default UserManagement
