import db from './database.js'
import bcrypt from 'bcryptjs'
import dotenv from 'dotenv'

dotenv.config()

class User {
  static async create({ username, password, email, role = 'user', fullName, healthFacilityName, facilityUID }) {
    try {
      // Decide whether to store plaintext passwords.
      // When ENABLE_BCRYPT is explicitly set to 'false' (string), use plaintext.
      // This allows turning bcrypt off in development by setting ENABLE_BCRYPT=false in .env
      const enableBcryptEnv = typeof process.env.ENABLE_BCRYPT !== 'undefined' ? String(process.env.ENABLE_BCRYPT).toLowerCase() : undefined
      const usePlainTextPasswords = enableBcryptEnv === 'false'

      let passwordToStore = password
      if (!usePlainTextPasswords) {
        // Hash password for environments where bcrypt is enabled
        const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS) || 12
        passwordToStore = await bcrypt.hash(password, saltRounds)
      }

      const query = `
        INSERT INTO users (username, password_hash, email, role, phone_number, health_facility_name, facility_uid, is_active, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, 1, CURRENT_TIMESTAMP)
      `
      const values = [username, passwordToStore, email, role, fullName || '', healthFacilityName || '', facilityUID || null]
      const result = await db.run(query, values)

      // Get the created user
      const newUser = await this.findById(result.lastID)
      return newUser
    } catch (error) {
      throw error
    }
  }

  static async findByUsername(username) {
    try {
      const query = `
        SELECT id, username, password_hash as password, email, role, phone_number as full_name,
               health_facility_name, facility_uid, is_active, created_at, updated_at
        FROM users
        WHERE username = ? AND is_active = 1
      `
      const user = await db.get(query, [username])

      return user || null
    } catch (error) {
      throw error
    }
  }

  static async findById(id) {
    try {
      const query = `
        SELECT id, username, password_hash as password, email, role, phone_number as full_name,
               health_facility_name, facility_uid, is_active, created_at, updated_at
        FROM users
        WHERE id = ? AND is_active = 1
      `
      const user = await db.get(query, [id])

      return user || null
    } catch (error) {
      throw error
    }
  }

  static async updateLastLogin(id) {
    try {
      const query = `
        UPDATE users
        SET updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
      `
      await db.run(query, [id])
    } catch (error) {
      throw error
    }
  }

  static async verifyPassword(plainPassword, hashedPassword) {
    try {
      // Honor ENABLE_BCRYPT environment variable. If explicitly set to 'false',
      // stored passwords are plain text and should be compared directly.
      const enableBcryptEnv = typeof process.env.ENABLE_BCRYPT !== 'undefined' ? String(process.env.ENABLE_BCRYPT).toLowerCase() : undefined
      const usePlainTextPasswords = enableBcryptEnv === 'false'

      if (usePlainTextPasswords) {
        // Direct password comparison for plaintext mode
        return plainPassword === hashedPassword
      }

      // Default: bcrypt comparison
      return await bcrypt.compare(plainPassword, hashedPassword)
    } catch (error) {
      throw error
    }
  }

  static async getAllUsers() {
    try {
      const query = `
        SELECT u.id, u.username, u.email, u.role, u.phone_number as full_name, 
               u.health_facility_name, u.facility_uid, u.is_active, u.created_at, u.updated_at,
               f.District, f.Region, f.LevelOfCare
        FROM users u
        LEFT JOIN spars_facilities f ON u.facility_uid = f.DHIS2FacilityUID
        WHERE u.is_active = 1
        ORDER BY u.created_at DESC
      `
      const users = await db.all(query)

      return users
    } catch (error) {
      throw error
    }
  }

  static async updateUser(id, updates) {
    try {
      const allowedFields = ['email', 'role', 'phone_number', 'health_facility_name', 'facility_uid']
      const fields = []
      const values = []

      for (const [key, value] of Object.entries(updates)) {
        if (allowedFields.includes(key) && value !== undefined) {
          fields.push(`${key} = ?`)
          values.push(value)
        }
      }

      if (fields.length === 0) {
        throw new Error('No valid fields to update')
      }

      values.push(id)
      const query = `
        UPDATE users
        SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP
        WHERE id = ? AND is_active = 1
      `

      const result = await db.run(query, values)
      if (result.changes > 0) {
        return await this.findById(id)
      }
      return null
    } catch (error) {
      throw error
    }
  }

  static async deactivateUser(id) {
    try {
      const query = `
        UPDATE users
        SET is_active = 0, updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
      `
      await db.run(query, [id])
    } catch (error) {
      throw error
    }
  }
}

export default User
