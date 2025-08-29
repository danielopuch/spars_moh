import pool from '../src/models/database.js'

const createTables = async () => {
  try {
    console.log('🔄 Starting database migration...')

    // Create users table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        role VARCHAR(20) DEFAULT 'user' CHECK (role IN ('user', 'admin', 'manager', 'analyst')),
        full_name VARCHAR(100) NOT NULL,
        is_active BOOLEAN DEFAULT true,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        last_login TIMESTAMP WITH TIME ZONE
      )
    `)

    // Create indexes for performance
    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
      CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
      CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
      CREATE INDEX IF NOT EXISTS idx_users_active ON users(is_active);
    `)

    // Create health_alerts table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS health_alerts (
        id SERIAL PRIMARY KEY,
        title VARCHAR(200) NOT NULL,
        description TEXT,
        alert_type VARCHAR(50) NOT NULL,
        severity VARCHAR(20) DEFAULT 'medium' CHECK (severity IN ('low', 'medium', 'high', 'critical')),
        status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'investigating', 'resolved', 'closed')),
        location VARCHAR(100),
        coordinates POINT,
        affected_population INTEGER,
        reported_by INTEGER REFERENCES users(id),
        assigned_to INTEGER REFERENCES users(id),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        resolved_at TIMESTAMP WITH TIME ZONE
      )
    `)

    // Create response_teams table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS response_teams (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        description TEXT,
        team_leader INTEGER REFERENCES users(id),
        status VARCHAR(20) DEFAULT 'available' CHECK (status IN ('available', 'deployed', 'maintenance')),
        location VARCHAR(100),
        contact_info JSONB,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `)

    // Create facilities table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS facilities (
        id SERIAL PRIMARY KEY,
        name VARCHAR(150) NOT NULL,
        facility_type VARCHAR(50) NOT NULL,
        location VARCHAR(100),
        coordinates POINT,
        capacity INTEGER,
        current_occupancy INTEGER DEFAULT 0,
        contact_info JSONB,
        status VARCHAR(20) DEFAULT 'operational' CHECK (status IN ('operational', 'maintenance', 'closed')),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `)

    // Create audit_logs table for tracking changes
    await pool.query(`
      CREATE TABLE IF NOT EXISTS audit_logs (
        id SERIAL PRIMARY KEY,
        table_name VARCHAR(50) NOT NULL,
        record_id INTEGER NOT NULL,
        action VARCHAR(20) NOT NULL CHECK (action IN ('CREATE', 'UPDATE', 'DELETE')),
        old_values JSONB,
        new_values JSONB,
        changed_by INTEGER REFERENCES users(id),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `)

    console.log('✅ Database migration completed successfully!')
    console.log('📊 Created tables:')
    console.log('   - users (with indexes)')
    console.log('   - health_alerts')
    console.log('   - response_teams')
    console.log('   - facilities')
    console.log('   - audit_logs')

  } catch (error) {
    console.error('❌ Migration failed:', error)
    throw error
  }
}

// Run migration
const runMigration = async () => {
  try {
    await createTables()
    console.log('🎉 Migration completed!')
    process.exit(0)
  } catch (error) {
    console.error('💥 Migration failed:', error)
    process.exit(1)
  }
}

// Only run if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  runMigration()
}

export default createTables
