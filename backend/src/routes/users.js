import express from 'express'
import { body, validationResult } from 'express-validator'
import User from '../models/User.js'
import { authenticateToken, requireRole } from '../middleware/auth.js'

const router = express.Router()

// Validation rules for user creation
const createUserValidation = [
  body('username')
    .notEmpty()
    .withMessage('Username is required')
    .isLength({ min: 3, max: 50 })
    .withMessage('Username must be between 3 and 50 characters')
    .matches(/^[a-zA-Z0-9_-]+$/)
    .withMessage('Username can only contain letters, numbers, underscores, and hyphens'),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
  body('email')
    .isEmail()
    .withMessage('Valid email is required')
    .normalizeEmail(),
  body('fullName')
    .notEmpty()
    .withMessage('Full name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Full name must be between 2 and 100 characters')
    .trim(),
  body('role')
    .optional()
    .isIn(['user', 'admin', 'manager', 'facility_user'])
    .withMessage('Invalid role specified'),
  body('healthFacilityName')
    .optional()
    .isLength({ min: 1, max: 200 })
    .withMessage('Health facility name must be between 1 and 200 characters'),
  body('facilityUID')
    .optional()
    .isLength({ min: 1, max: 50 })
    .withMessage('Facility UID must be valid')
]

// Create new user (admin only)
router.post('/', authenticateToken, requireRole(['admin']), createUserValidation, async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Invalid input',
        details: errors.array()
      })
    }

    const { username, password, email, fullName, role = 'facility_user', healthFacilityName, facilityUID } = req.body

    // Check if user already exists
    const existingUser = await User.findByUsername(username)
    if (existingUser) {
      return res.status(409).json({
        error: 'Username already exists'
      })
    }

    // If facilityUID is provided, validate it exists and get facility name
    let finalFacilityName = healthFacilityName
    if (facilityUID) {
      const db = (await import('../models/database.js')).default
      const facility = await db.get('SELECT HealthFacilityName FROM spars_facilities WHERE DHIS2FacilityUID = ?', [facilityUID])
      if (facility) {
        finalFacilityName = facility.HealthFacilityName
      }
    }

    // Create new user
    const newUser = await User.create({
      username,
      password,
      email,
      fullName,
      role,
      healthFacilityName: finalFacilityName,
      facilityUID
    })

    // Remove password from response
    const { password: _, ...userWithoutPassword } = newUser

    res.status(201).json({
      message: 'User created successfully',
      user: userWithoutPassword
    })
  } catch (error) {
    console.error('Create user error:', error)
    res.status(500).json({
      error: 'Failed to create user'
    })
  }
})

// Get all users (admin only)
router.get('/', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const users = await User.getAllUsers()
    res.json({ users })
  } catch (error) {
    console.error('Get users error:', error)
    res.status(500).json({
      error: 'Failed to retrieve users'
    })
  }
})

// Get all facilities for assignment (admin only)
router.get('/facilities', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const db = (await import('../models/database.js')).default

    // Get all facilities, not just "Active" ones since the column might have different values
    const facilities = await db.all(`
      SELECT
        DHIS2FacilityUID,
        HealthFacilityName,
        District,
        Region,
        LevelOfCare,
        Ownership,
        HealthFacilityActive
      FROM spars_facilities
      WHERE HealthFacilityName IS NOT NULL 
        AND HealthFacilityName != ''
        AND DHIS2FacilityUID IS NOT NULL
      ORDER BY District, HealthFacilityName
    `)

    res.json({ facilities })
  } catch (error) {
    console.error('Get facilities error:', error)
    res.status(500).json({
      error: 'Failed to retrieve facilities'
    })
  }
})

// Get current user's profile with facility data
router.get('/profile', authenticateToken, async (req, res) => {
  try {
    const { password: _, ...userWithoutPassword } = req.user
    
    // If user has a facility assigned, get the facility details
    let facilityData = null
    if (userWithoutPassword.facility_uid) {
      const db = (await import('../models/database.js')).default
      facilityData = await db.get(`
        SELECT 
          DHIS2FacilityUID,
          HealthFacilityName,
          Region,
          District,
          HealthSubDistrict,
          LevelOfCare,
          Ownership,
          InChargeName,
          InChargeContactNo,
          ResponsibleMMS,
          AccreditedForARV,
          AccreditedForTB,
          AccreditedForPMTCTEMTCT,
          AccreditedForLaboratory,
          AccreditedForGPP
        FROM spars_facilities 
        WHERE DHIS2FacilityUID = ?
      `, [userWithoutPassword.facility_uid])
    }
    
    res.json({ 
      user: userWithoutPassword,
      facility: facilityData
    })
  } catch (error) {
    console.error('Get profile error:', error)
    res.status(500).json({
      error: 'Failed to get profile'
    })
  }
})

// Update user (admin can update any user, users can update themselves)
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const userId = parseInt(req.params.id)
    const { email, role, fullName, healthFacilityName, facilityUID } = req.body

    // Check permissions
    if (req.user.role !== 'admin' && req.user.id !== userId) {
      return res.status(403).json({
        error: 'Insufficient permissions'
      })
    }

    // If facilityUID is provided, validate it exists and get facility name
    let finalFacilityName = healthFacilityName
    if (facilityUID) {
      const db = (await import('../models/database.js')).default
      const facility = await db.get('SELECT HealthFacilityName FROM spars_facilities WHERE DHIS2FacilityUID = ?', [facilityUID])
      if (facility) {
        finalFacilityName = facility.HealthFacilityName
      }
    }

    // Non-admin users cannot change roles
    const updates = { 
      email, 
      phone_number: fullName,
      health_facility_name: finalFacilityName,
      facility_uid: facilityUID
    }
    if (req.user.role === 'admin') {
      updates.role = role
    }

    const updatedUser = await User.updateUser(userId, updates)
    
    if (!updatedUser) {
      return res.status(404).json({
        error: 'User not found'
      })
    }

    res.json({
      message: 'User updated successfully',
      user: updatedUser
    })
  } catch (error) {
    console.error('Update user error:', error)
    res.status(500).json({
      error: 'Failed to update user'
    })
  }
})

// Deactivate user (admin only)
router.delete('/:id', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const userId = parseInt(req.params.id)

    // Don't allow admins to deactivate themselves
    if (req.user.id === userId) {
      return res.status(400).json({
        error: 'Cannot deactivate your own account'
      })
    }

    await User.deactivateUser(userId)
    
    res.json({
      message: 'User deactivated successfully'
    })
  } catch (error) {
    console.error('Deactivate user error:', error)
    res.status(500).json({
      error: 'Failed to deactivate user'
    })
  }
})

export default router
