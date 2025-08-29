import User from '../models/User.js'
import { generateToken } from '../middleware/auth.js'
import { validationResult } from 'express-validator'

export const login = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Invalid input',
        details: errors.array()
      })
    }

    const { username, password } = req.body

    // Find user by username
    const user = await User.findByUsername(username)
    if (!user) {
      return res.status(401).json({
        error: 'Invalid username or password'
      })
    }

    // Verify password
    const isPasswordValid = await User.verifyPassword(password, user.password)
    if (!isPasswordValid) {
      return res.status(401).json({
        error: 'Invalid username or password'
      })
    }

    // Update last login
    await User.updateLastLogin(user.id)

    // Generate JWT token
    const token = generateToken(user.id)

    // Remove password from user object
    const { password: _, ...userWithoutPassword } = user

    res.json({
      message: 'Login successful',
      token,
      user: userWithoutPassword
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({
      error: 'Login failed'
    })
  }
}

export const register = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Invalid input',
        details: errors.array()
      })
    }

    const { username, password, email, fullName, role = 'user' } = req.body

    // Check if user already exists
    const existingUser = await User.findByUsername(username)
    if (existingUser) {
      return res.status(409).json({
        error: 'Username already exists'
      })
    }

    // Create new user
    const newUser = await User.create({
      username,
      password,
      email,
      fullName,
      role
    })

    // Generate JWT token
    const token = generateToken(newUser.id)

    res.status(201).json({
      message: 'User created successfully',
      token,
      user: newUser
    })
  } catch (error) {
    console.error('Registration error:', error)
    
    if (error.code === '23505') {
      return res.status(409).json({
        error: 'Username or email already exists'
      })
    }
    
    res.status(500).json({
      error: 'Registration failed'
    })
  }
}

export const verifyToken = async (req, res) => {
  try {
    // If we reach here, the token is valid (middleware verified it)
    const { password: _, ...userWithoutPassword } = req.user

    res.json({
      message: 'Token is valid',
      user: userWithoutPassword
    })
  } catch (error) {
    console.error('Token verification error:', error)
    res.status(500).json({
      error: 'Token verification failed'
    })
  }
}

export const logout = async (req, res) => {
  try {
    // In a stateless JWT implementation, logout is handled on the client side
    // by removing the token from storage. 
    // Here we just acknowledge the logout request.
    res.json({
      message: 'Logout successful'
    })
  } catch (error) {
    console.error('Logout error:', error)
    res.status(500).json({
      error: 'Logout failed'
    })
  }
}

export const getProfile = async (req, res) => {
  try {
    const { password: _, ...userWithoutPassword } = req.user
    
    res.json({
      user: userWithoutPassword
    })
  } catch (error) {
    console.error('Get profile error:', error)
    res.status(500).json({
      error: 'Failed to get profile'
    })
  }
}
